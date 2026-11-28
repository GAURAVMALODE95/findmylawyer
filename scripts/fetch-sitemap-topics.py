#!/usr/bin/env python3
"""
Fetch a public XML sitemap (or sitemap index), extract URLs and human-readable
topic/query slugs into structured JSON arrays for editorial topic research.

Usage:
  python3 scripts/fetch-sitemap-topics.py
  python3 scripts/fetch-sitemap-topics.py --url https://lawrato.com/sitemap.xml --output docs/content/lawrato-sitemap-topics.json
"""

from __future__ import annotations

import argparse
import gzip
import json
import re
import time
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote, urlparse

DEFAULT_URL = "https://lawrato.com/sitemap.xml"
DEFAULT_OUTPUT = "docs/content/lawrato-sitemap-topics.json"
DEFAULT_QUESTIONS_OUTPUT = "docs/content/lawrato-legal-questions.json"
USER_AGENT = "Mozilla/5.0 (compatible; FindMyLawyerTopicResearch/1.0)"
MAX_CHILD_SITEMAPS = 50


def fetch_xml(url: str, timeout: int = 20) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = resp.read()
        encoding = (resp.headers.get("Content-Encoding") or "").lower()
        if encoding == "gzip" or url.endswith(".gz"):
            try:
                return gzip.decompress(data)
            except OSError:
                return data
        return data


def strip_ns(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def slug_to_topic(slug: str) -> str:
    cleaned = unquote(slug).strip("/")
    cleaned = cleaned.replace("-", " ").replace("_", " ")
    return " ".join(cleaned.split())


def parse_urlset(root: ET.Element) -> list[dict[str, str]]:
    entries: list[dict[str, str]] = []
    for child in root:
        if strip_ns(child.tag) != "url":
            continue
        loc = ""
        lastmod = ""
        changefreq = ""
        priority = ""
        for field in child:
            name = strip_ns(field.tag)
            text = (field.text or "").strip()
            if name == "loc":
                loc = text
            elif name == "lastmod":
                lastmod = text
            elif name == "changefreq":
                changefreq = text
            elif name == "priority":
                priority = text

        if not loc:
            continue

        parsed = urlparse(loc)
        segments = [seg for seg in parsed.path.split("/") if seg]
        category = segments[0] if segments else "home"
        slug = segments[-1] if segments else ""
        topic = slug_to_topic(slug) if slug else "home"

        entries.append(
            {
                "url": loc,
                "path": parsed.path or "/",
                "category": category,
                "slug": slug,
                "topic": topic,
                "lastmod": lastmod,
                "changefreq": changefreq,
                "priority": priority,
            }
        )
    return entries


def collect_sitemap_urls(root_url: str) -> list[dict[str, str]]:
    xml_bytes = fetch_xml(root_url)
    root = ET.fromstring(xml_bytes)
    root_tag = strip_ns(root.tag)

    if root_tag == "urlset":
        return parse_urlset(root)

    if root_tag == "sitemapindex":
        child_urls: list[str] = []
        for child in root:
            if strip_ns(child.tag) != "sitemap":
                continue
            for field in child:
                if strip_ns(field.tag) == "loc" and field.text:
                    child_urls.append(field.text.strip())

        all_entries: list[dict[str, str]] = []
        for idx, child_url in enumerate(child_urls[:MAX_CHILD_SITEMAPS]):
            if idx > 0:
                time.sleep(0.25)
            child_xml = fetch_xml(child_url)
            child_root = ET.fromstring(child_xml)
            if strip_ns(child_root.tag) == "urlset":
                all_entries.extend(parse_urlset(child_root))
        return all_entries

    raise ValueError(f"Unsupported sitemap root tag: {root_tag}")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Extract URLs and topic queries from an XML sitemap into JSON."
    )
    parser.add_argument("--url", default=DEFAULT_URL, help="Sitemap XML URL")
    parser.add_argument(
        "--output", default=DEFAULT_OUTPUT, help="Output JSON file path"
    )
    parser.add_argument(
        "--questions-output",
        default=DEFAULT_QUESTIONS_OUTPUT,
        help="Output JSON file path for filtered *-legal-advice questions",
    )
    args = parser.parse_args()

    print(f"Fetching sitemap: {args.url}")
    entries = collect_sitemap_urls(args.url)

    # Deduplicate URLs while preserving order
    seen_urls: set[str] = set()
    unique_entries: list[dict[str, str]] = []
    for entry in entries:
        if entry["url"] not in seen_urls:
            seen_urls.add(entry["url"])
            unique_entries.append(entry)

    # Deduplicated array of human-readable topics/queries
    seen_topics: set[str] = set()
    topics_array: list[str] = []
    for entry in unique_entries:
        topic = entry["topic"]
        if topic and topic != "home" and topic not in seen_topics:
            seen_topics.add(topic)
            topics_array.append(topic)

    category_counts = dict(
        Counter(entry["category"] for entry in unique_entries).most_common(30)
    )

    payload = {
        "source": args.url,
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "totalUrls": len(unique_entries),
        "totalUniqueTopics": len(topics_array),
        "topCategories": category_counts,
        "topics": topics_array,
        "urls": unique_entries,
    }

    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    # Also build a clean, compact array of real Q&A questions (*-legal-advice/*)
    questions_by_category: dict[str, list[str]] = defaultdict(list)
    all_questions: list[str] = []
    seen_questions: set[str] = set()
    for entry in unique_entries:
        if entry["category"].endswith("-legal-advice") and entry["path"].count("/") >= 2:
            clean_q = re.sub(r"\s+\d+$", "", entry["topic"]).strip()
            if clean_q and clean_q not in seen_questions:
                seen_questions.add(clean_q)
                all_questions.append(clean_q)
                questions_by_category[entry["category"]].append(clean_q)

    sorted_qa_counts = dict(
        sorted(
            ((cat, len(qs)) for cat, qs in questions_by_category.items()),
            key=lambda item: item[1],
            reverse=True,
        )
    )
    questions_payload = {
        "source": args.url,
        "fetchedAt": payload["fetchedAt"],
        "totalQuestions": len(all_questions),
        "categoryCounts": sorted_qa_counts,
        "questions": all_questions,
        "questionsByCategory": dict(questions_by_category),
    }
    questions_path = Path(args.questions_output)
    questions_path.parent.mkdir(parents=True, exist_ok=True)
    questions_path.write_text(
        json.dumps(questions_payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    print(f"Saved {len(unique_entries)} URLs ({len(topics_array)} unique topics) -> {output_path}")
    print(f"Saved {len(all_questions)} clean legal questions -> {questions_path}")
    print("\nTop Q&A categories:")
    for cat, count in list(sorted_qa_counts.items())[:10]:
        print(f"  - {cat}: {count}")
    print("\nSample cheque-bounce questions:")
    for sample in questions_by_category.get("cheque-bounce-legal-advice", [])[:8]:
        print(f"  - {sample}")


if __name__ == "__main__":
    main()
