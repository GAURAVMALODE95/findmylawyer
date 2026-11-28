#!/usr/bin/env node

/**
 * Asserts core SEO signals on a running production server.
 * Usage: npm run build && npm run start (other terminal) && npm run seo:check
 */

const BASE = (process.env.SEO_CHECK_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

function fail(message) {
  console.error(`✖ ${message}`);
  process.exitCode = 1;
}

function ok(message) {
  console.log(`✔ ${message}`);
}

async function fetchText(path) {
  const url = `${BASE}${path}`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`${url} → HTTP ${res.status}`);
  }
  return { url, text: await res.text(), headers: res.headers };
}

function assertIncludes(haystack, needle, label) {
  if (!haystack.includes(needle)) {
    fail(`${label}: expected to find ${JSON.stringify(needle)}`);
    return false;
  }
  ok(label);
  return true;
}

function matchCount(html, regex) {
  return [...html.matchAll(regex)].length;
}

async function main() {
  console.log(`SEO check against ${BASE}\n`);

  let sitemap;
  let robots;
  let home;

  try {
    sitemap = await fetchText("/sitemap.xml");
    robots = await fetchText("/robots.txt");
    home = await fetchText("/");
  } catch (error) {
    fail(
      `Could not fetch from ${BASE}. Start the app with \`npm run build && npm run start\` first. ${error instanceof Error ? error.message : error}`,
    );
    process.exit(1);
  }

  assertIncludes(sitemap.text, "<urlset", "sitemap.xml is a urlset");
  assertIncludes(sitemap.text, "<loc>", "sitemap.xml has loc entries");

  assertIncludes(robots.text, "User-Agent", "robots.txt has User-Agent");
  assertIncludes(robots.text, "Sitemap:", "robots.txt has Sitemap");

  const html = home.text;

  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  if (!titleMatch?.[1]?.trim()) {
    fail("home HTML missing <title>");
  } else {
    ok(`title: ${titleMatch[1].trim()}`);
  }

  const descMatch = html.match(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i,
  ) || html.match(
    /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i,
  );
  if (!descMatch?.[1]?.trim()) {
    fail("home HTML missing meta description");
  } else {
    ok(`meta description present`);
  }

  const canonicalMatch = html.match(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
  ) || html.match(
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i,
  );
  if (!canonicalMatch?.[1]) {
    fail("home HTML missing canonical link");
  } else {
    ok(`canonical: ${canonicalMatch[1]}`);
  }

  const h1Count = matchCount(html, /<h1[\s>]/gi);
  if (h1Count !== 1) {
    fail(`expected exactly one <h1>, found ${h1Count}`);
  } else {
    ok("exactly one h1");
  }

  const langMatch = html.match(/<html[^>]+lang=["']([^"']+)["']/i);
  if (!langMatch?.[1]) {
    fail("html lang attribute missing");
  } else {
    ok(`lang=${langMatch[1]}`);
  }

  const hasOgTitle = /property=["']og:title["']/i.test(html);
  const hasOgDesc = /property=["']og:description["']/i.test(html);
  const hasOgUrl = /property=["']og:url["']/i.test(html);
  if (!hasOgTitle || !hasOgDesc || !hasOgUrl) {
    fail("missing required Open Graph tags (og:title, og:description, og:url)");
  } else {
    ok("Open Graph tags present");
  }

  const ldBlocks = [...html.matchAll(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )];
  if (ldBlocks.length === 0) {
    fail("no JSON-LD script blocks found");
  } else {
    let parsed = 0;
    for (const block of ldBlocks) {
      try {
        JSON.parse(block[1]);
        parsed += 1;
      } catch {
        fail("JSON-LD block failed to parse");
      }
    }
    if (parsed === ldBlocks.length) {
      ok(`JSON-LD parses (${parsed} block(s))`);
    }
  }

  if (process.exitCode) {
    console.error("\nSEO check failed.");
    process.exit(process.exitCode);
  }

  console.log("\nSEO check passed.");
}

main();
