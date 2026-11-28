import type { LegalGuide } from "@/data/guides/types";

export const GUIDES_BATCH_1: LegalGuide[] = [
  {
    slug: "anticipatory-bail-india-bnss-482",
    title: "Anticipatory Bail & FIR Quashing in India (Section 482 & 528 BNSS)",
    shortTitle: "Anticipatory Bail (BNSS Sec. 482)",
    metaTitle: "Anticipatory Bail in India (Section 482 BNSS / 438 CrPC): Process & Grounds",
    metaDescription:
      "Complete guide to Anticipatory Bail under Section 482 BNSS (formerly Section 438 CrPC) and FIR Quashing under Section 528 BNSS in India: eligibility, court process, conditions, and Supreme Court rules.",
    category: "Criminal Law",
    primaryStatutes: [
      "Section 482 BNSS, 2023 (formerly Sec. 438 CrPC)",
      "Section 528 BNSS, 2023 (formerly Sec. 482 CrPC)",
      "Section 35 BNSS, 2023 (formerly Sec. 41 & 41A CrPC)",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 8,
    directAnswer:
      "Anticipatory bail (pre-arrest bail) under Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (formerly Section 438 CrPC) allows a person who has a reasonable apprehension of arrest for a non-bailable offence to seek a direction from a Court of Session or High Court that they be released on bail if arrested. A Magistrate cannot grant anticipatory bail.",
    statuteMappings: [
      {
        subject: "Anticipatory (Pre-Arrest) Bail",
        currentProvision: "Section 482 BNSS, 2023",
        formerProvision: "Section 438 CrPC, 1973",
        note: "Filed before Sessions Court or High Court when apprehending arrest in a non-bailable offence.",
      },
      {
        subject: "Inherent Power to Quash FIR",
        currentProvision: "Section 528 BNSS, 2023",
        formerProvision: "Section 482 CrPC, 1973",
        note: "Exercised exclusively by the High Court to prevent abuse of process or quash settled/baseless FIRs.",
      },
      {
        subject: "Notice of Appearance Before Arrest",
        currentProvision: "Section 35(3) BNSS, 2023",
        formerProvision: "Section 41A CrPC, 1973",
        note: "Police must issue notice instead of automatic arrest for offences punishable up to 7 years.",
      },
      {
        subject: "Regular Bail (Sessions / High Court)",
        currentProvision: "Section 483 BNSS, 2023",
        formerProvision: "Section 439 CrPC, 1973",
        note: "Applies after arrest or custody; also covers cancellation of bail under Section 483(3).",
      },
    ],
    keyTimelines: [
      {
        stage: "Interim Protection",
        limit: "1 to 3 days",
        detail: "Sessions Court or High Court may grant interim protection from arrest pending police reply.",
      },
      {
        stage: "Notice to Public Prosecutor",
        limit: "7 days (typical)",
        detail: "Court hears the Public Prosecutor and examines the Case Diary / FIR allegations.",
      },
      {
        stage: "Duration of Anticipatory Bail",
        limit: "Until end of trial",
        detail: "As held by the Supreme Court, anticipatory bail generally continues until trial concludes unless expressly limited.",
      },
    ],
    steps: [
      {
        title: "Verify whether an FIR or complaint exists",
        description:
          "Check if an FIR, Zero FIR, or police notice under Section 35(3) BNSS (formerly 41A CrPC) has been issued. Filing an FIR is not strictly mandatory to apply, provided there is a concrete reason to apprehend arrest.",
      },
      {
        title: "Prepare the Anticipatory Bail Petition",
        description:
          "Draft the petition through an advocate setting out the facts, why the allegations are unfounded or custodial interrogation is unnecessary, your permanent residence, and willingness to cooperate with the investigation.",
      },
      {
        title: "File before the Court of Session first",
        description:
          "Although Section 482 BNSS gives concurrent jurisdiction to both the Court of Session and the High Court, judicial practice requires approaching the Sessions Court first unless exceptional circumstances exist.",
      },
      {
        title: "Seek interim protection at the first hearing",
        description:
          "While the court issues notice to the Public Prosecutor and Investigating Officer, your counsel may request interim protection against arrest until the final order.",
      },
      {
        title: "Comply with bail bonds and conditions",
        description:
          "Once granted, furnish personal and surety bonds as directed, join the investigation when summoned, do not tamper with evidence, and follow any travel restrictions.",
      },
    ],
    documents: [
      "Copy of the FIR or Section 35(3) BNSS / 41A CrPC notice (if available)",
      "Government-issued identity and address proof (Aadhaar / Passport)",
      "Supporting evidence showing innocence, alibi, or civil nature of the dispute",
      "Details of prior criminal history (clean antecedent affidavit)",
      "Vakalatnama and surety details for executing the bail bond",
    ],
    landmarkCases: [
      {
        name: "Gurbaksh Singh Sibbia v. State of Punjab",
        citation: "(1980) 2 SCC 565",
        principle:
          "Constitution Bench laid down core principles for anticipatory bail: Section 438 (now 482 BNSS) protects personal liberty under Article 21 and must not be restricted by rigid judge-made rules.",
      },
      {
        name: "Sushila Aggarwal v. State (NCT of Delhi)",
        citation: "(2020) 5 SCC 1",
        principle:
          "5-Judge Constitution Bench held that anticipatory bail does not automatically expire after a fixed period and can normally continue until the end of the trial.",
      },
      {
        name: "Arnesh Kumar v. State of Bihar",
        citation: "(2014) 8 SCC 273",
        principle:
          "Mandated that police must not make automatic arrests for offences punishable with imprisonment up to 7 years and must serve a notice of appearance first.",
      },
    ],
    sections: [
      {
        id: "grounds-considered",
        heading: "Key Factors Courts Weigh Before Granting Anticipatory Bail",
        paragraphs: [
          "Granting anticipatory bail is a judicial discretion exercised on the facts of each case. Courts balance the personal liberty of the accused against the need for an effective police investigation.",
        ],
        bullets: [
          "Nature and gravity of the accusation and whether custodial interrogation is genuinely required.",
          "Antecedents of the applicant, including any prior convictions or absconding history.",
          "Possibility of the applicant fleeing from justice or influencing witnesses.",
          "Whether the accusation appears motivated by personal vendetta, business rivalry, or matrimonial discord.",
        ],
      },
      {
        id: "when-not-available",
        heading: "Statutory Bars & When Anticipatory Bail Is Restricted",
        paragraphs: [
          "Section 482(4) BNSS bars anticipatory bail for specific grave sexual offences against minors. Separately, Section 18 of the SC/ST (Prevention of Atrocities) Act, 1989 restricts pre-arrest bail unless no prima facie offence is made out on the face of the complaint.",
          "If a person has already been declared a proclaimed offender or has evaded court process, courts ordinarily refuse pre-arrest relief.",
        ],
      },
      {
        id: "quashing-vs-bail",
        heading: "Anticipatory Bail vs. FIR Quashing (Section 528 BNSS)",
        paragraphs: [
          "Anticipatory bail only protects you from arrest while the investigation and trial continue. If the FIR itself discloses no criminal offence, is purely a civil dispute, or the parties in a non-compoundable matrimonial/commercial matter have genuinely settled, you must file a separate quashing petition before the High Court under Section 528 BNSS (formerly Section 482 CrPC).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I apply for anticipatory bail before an FIR is registered?",
        answer:
          "Yes. An FIR is not a mandatory precondition under Section 482 BNSS, as long as you can show concrete facts creating a reasonable apprehension of arrest for a non-bailable offence.",
      },
      {
        question: "Can a Magistrate grant anticipatory bail in India?",
        answer:
          "No. Only a Court of Session or a High Court has jurisdiction to grant anticipatory bail under Section 482 BNSS.",
      },
      {
        question: "What if the Sessions Court rejects my anticipatory bail application?",
        answer:
          "You can immediately file a fresh anticipatory bail application before the High Court having territorial jurisdiction, and if rejected there, approach the Supreme Court via a Special Leave Petition (SLP).",
      },
      {
        question: "Does anticipatory bail apply to Section 85 BNS (formerly 498A IPC)?",
        answer:
          "Yes. Section 85 BNS is a non-bailable offence punishable up to 3 years, so anticipatory bail under Section 482 BNSS is maintainable, alongside the mandatory Arnesh Kumar / Section 35(3) BNSS notice safeguards.",
      },
      {
        question: "Can anticipatory bail be cancelled later?",
        answer:
          "Yes. Under Section 483(3) BNSS, the court that granted bail or a superior court can cancel it if the accused misuses liberty, threatens witnesses, or violates bail conditions.",
      },
    ],
    relatedSlugs: [
      "domestic-violence-498a-bns-85-india",
      "cheque-bounce-section-138-ni-act",
      "legal-notice-money-recovery-india",
    ],
  },
  {
    slug: "cheque-bounce-section-138-ni-act",
    title: "Cheque Bounce Case Procedure, Legal Notice & Timelines (Section 138 NI Act)",
    shortTitle: "Cheque Bounce (Section 138 NI Act)",
    metaTitle: "Cheque Bounce Case in India (Section 138 NI Act): Notice, Timeline & Punishment",
    metaDescription:
      "Step-by-step guide to Section 138 Negotiable Instruments Act cheque bounce cases in India: 30-day legal notice, 15-day payment window, Magistrate filing, Section 143A interim compensation, and defences.",
    category: "Banking & Finance",
    primaryStatutes: [
      "Section 138, Negotiable Instruments Act, 1881",
      "Section 142, Negotiable Instruments Act, 1881",
      "Section 143A & 148, Negotiable Instruments Act, 1881",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 8,
    directAnswer:
      "Under Section 138 of the Negotiable Instruments Act, 1881, dishonour of a cheque for insufficient funds or exceeding arrangement is a criminal offence punishable with up to 2 years imprisonment, a fine up to twice the cheque amount, or both. To prosecute, the payee must send a written demand notice within 30 days of receiving the bank return memo, wait 15 days for payment, and file a Magistrate complaint within 1 month thereafter.",
    statuteMappings: [
      {
        subject: "Offence of Cheque Dishonour",
        currentProvision: "Section 138 NI Act, 1881",
        note: "Applies to cheques issued towards a legally enforceable debt or liability.",
      },
      {
        subject: "Presumption in Favour of Holder",
        currentProvision: "Section 139 NI Act, 1881",
        note: "Rebuttable presumption that the cheque was issued for discharge of a valid debt.",
      },
      {
        subject: "Offences by Companies",
        currentProvision: "Section 141 NI Act, 1881",
        note: "Makes directors/officers in charge of day-to-day business liable alongside the company.",
      },
      {
        subject: "Cognizance & Territorial Jurisdiction",
        currentProvision: "Section 142 & 142(2) NI Act, 1881",
        note: "Complaint filed where the payee's bank branch (account for collection) is situated.",
      },
      {
        subject: "Interim Compensation",
        currentProvision: "Section 143A NI Act, 1881",
        note: "Court may discretionarily order up to 20% of the cheque amount during trial.",
      },
    ],
    keyTimelines: [
      {
        stage: "Cheque Presentation Validity",
        limit: "3 months",
        detail: "As per RBI directions, a cheque must be presented within 3 months from the date written on it.",
      },
      {
        stage: "Statutory Demand Notice",
        limit: "Within 30 days",
        detail: "Must be sent in writing within 30 days of receiving the Cheque Return Memo from the bank.",
      },
      {
        stage: "Drawer's Payment Window",
        limit: "15 days from receipt",
        detail: "Drawer has 15 clear days after receiving the notice to pay the cheque amount.",
      },
      {
        stage: "Filing Criminal Complaint",
        limit: "Within 1 month",
        detail: "Filed before the Judicial Magistrate First Class (JMFC) within 1 month after the 15-day period expires.",
      },
    ],
    steps: [
      {
        title: "Collect the original dishonoured cheque and Bank Return Memo",
        description:
          "Ensure the bank provides a stamped Cheque Return Memo stating the reason for dishonour (e.g., 'Funds Insufficient', 'Exceeds Arrangement', 'Payment Stopped by Drawer', or 'Account Closed').",
      },
      {
        title: "Send a 15-day Statutory Demand Notice within 30 days",
        description:
          "Issue a written legal notice via Registered Post AD / Speed Post (and email/WhatsApp as supplementary proof) demanding the exact cheque amount within 15 days of receipt.",
      },
      {
        title: "Wait for expiry of the 15-day statutory grace period",
        description:
          "Track postal delivery. The cause of action arises only after 15 full days pass from the date the drawer receives (or deliberately refuses) the notice without paying.",
      },
      {
        title: "File the Section 138 complaint within 1 month",
        description:
          "File the written complaint with an affidavit of evidence and original documents before the Judicial Magistrate having jurisdiction over the branch where the payee maintains their bank account.",
      },
      {
        title: "Seek summons and optional Section 143A interim compensation",
        description:
          "After verification, the Magistrate issues summons to the accused. If the accused pleads not guilty, you may apply for discretionary interim compensation up to 20% of the cheque amount.",
      },
    ],
    documents: [
      "Original dishonoured cheque (front and back copies)",
      "Original Bank Cheque Return Memo with bank seal and date",
      "Copy of the Section 138 statutory demand notice",
      "Speed Post / Registered AD dispatch receipt and India Post delivery tracking report",
      "Underlying debt proof (invoices, loan agreement, ledger, or written acknowledgement)",
      "Board Resolution / Authority Letter (if complainant is a company or firm)",
    ],
    landmarkCases: [
      {
        name: "Rakesh Ranjan Shrivastava v. State of Jharkhand",
        citation: "2024 INSC 205",
        principle:
          "Supreme Court held that interim compensation up to 20% under Section 143A NI Act is discretionary, not mandatory; courts must prima facie assess the merits of the complaint and defence.",
      },
      {
        name: "S. Nagesh v. Shobha S. Aradhya",
        citation: "2026 INSC 27",
        principle:
          "Supreme Court clarified that when a Section 138 complaint is filed beyond 1 month, the Magistrate must first decide and allow condonation of delay under Section 142(1)(b) before taking cognizance.",
      },
      {
        name: "Meters and Instruments Pvt. Ltd. v. Kanchan Mehta",
        citation: "(2018) 1 SCC 560",
        principle:
          "Reaffirmed that Section 138 offences are primarily compensatory in nature and compoundable; courts should encourage early settlement and compounding.",
      },
    ],
    sections: [
      {
        id: "civil-and-criminal",
        heading: "Criminal Prosecution vs. Civil Money Recovery",
        paragraphs: [
          "Section 138 NI Act is a criminal remedy aimed at deterring cheque dishonour and securing compensation, but you can also file a parallel summary civil suit under Order 37 CPC within 3 years to attach assets and recover the principal plus interest.",
        ],
      },
      {
        id: "common-defences",
        heading: "Common Defences Raised by the Accused",
        paragraphs: [
          "Because Section 139 raises a presumption in favour of the cheque holder, the burden shifts to the accused to rebut it on a preponderance of probabilities.",
        ],
        bullets: [
          "No legally enforceable debt existed (e.g., time-barred debt beyond 3 years without written acknowledgement).",
          "Cheque was given solely as blank security and misused without an crystallized liability on presentation date.",
          "Statutory timelines (30-day notice or 1-month complaint limit) were breached without condonation.",
          "In company cases under Section 141, a non-executive director was not responsible for day-to-day conduct of business.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if the drawer refuses to accept the Section 138 legal notice?",
        answer:
          "If a properly addressed notice sent via Registered Post/Speed Post is returned as 'Refused' or 'Unclaimed' despite intimation, courts treat it as deemed service under Section 27 of the General Clauses Act.",
      },
      {
        question: "Can a cheque bounce case be settled or withdrawn?",
        answer:
          "Yes. Offences under Section 138 NI Act are compoundable under Section 147 NI Act at any stage of trial or appeal, including through Lok Adalat or mediation.",
      },
      {
        question: "Is a post-dated or security cheque covered under Section 138?",
        answer:
          "Yes, provided that on the date the cheque is presented for encashment, an actual legally enforceable debt or liability of at least that amount exists and remains unpaid.",
      },
      {
        question: "Can I re-present a bounced cheque before sending a legal notice?",
        answer:
          "Yes. You may present a cheque multiple times within its 3-month validity period, and send the 30-day statutory notice based on the latest return memo.",
      },
      {
        question: "What if I miss the 30-day deadline to send the legal notice?",
        answer:
          "The 30-day notice period under Section 138(b) cannot be condoned by a court. However, if the cheque is still within its 3-month validity, you may present it again; otherwise, you can pursue a civil recovery suit under Order 37 CPC.",
      },
    ],
    relatedSlugs: [
      "legal-notice-money-recovery-india",
      "anticipatory-bail-india-bnss-482",
      "consumer-court-complaint-india",
    ],
  },
  {
    slug: "ancestral-property-rights-india",
    title: "Ancestral Property Rights, Daughter's Share & Partition Suit in India",
    shortTitle: "Ancestral Property & Partition",
    metaTitle: "Ancestral Property Rights in India: Daughter's Share, Rules & Partition Suit",
    metaDescription:
      "Understand ancestral vs self-acquired property in India, equal coparcenary rights of daughters under Section 6 Hindu Succession Act (Vineeta Sharma judgment), and how to file a partition suit.",
    category: "Property Law",
    primaryStatutes: [
      "Section 6, Hindu Succession Act, 1956 (as amended in 2005)",
      "Section 8 & 14, Hindu Succession Act, 1956",
      "Code of Civil Procedure, 1908 (Partition Suits)",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 8,
    directAnswer:
      "Under Hindu Mitakshara law, ancestral property is undivided property inherited through four generations of male lineage, in which coparceners acquire a right by birth. Following the 2005 Amendment to Section 6 of the Hindu Succession Act and the Supreme Court ruling in Vineeta Sharma v. Rakesh Sharma (2020), a daughter has the exact same coparcenary right by birth as a son, regardless of whether the father was alive on 9 September 2005.",
    statuteMappings: [
      {
        subject: "Daughter's Coparcenary Right by Birth",
        currentProvision: "Section 6, Hindu Succession Act, 1956",
        note: "Amended effective 9 Sept 2005; gives daughters equal share and liabilities as sons.",
      },
      {
        subject: "Intestate Succession of Male Hindu",
        currentProvision: "Section 8, Hindu Succession Act, 1956",
        note: "Self-acquired property without a Will passes equally to Class I heirs (mother, widow, sons, daughters).",
      },
      {
        subject: "Absolute Ownership of Female Hindu",
        currentProvision: "Section 14, Hindu Succession Act, 1956",
        note: "Property lawfully possessed by a Hindu woman is her absolute property, not a limited estate.",
      },
      {
        subject: "Limitation for Exclusion from Joint Property",
        currentProvision: "Article 110, Limitation Act, 1963",
        note: "12 years from the date the exclusion becomes known to the plaintiff.",
      },
    ],
    keyTimelines: [
      {
        stage: "Cut-off for Prior Registered Partitions",
        limit: "Before 20 Dec 2004",
        detail: "Section 6(1) proviso protects registered partitions or alienations completed before 20 December 2004.",
      },
      {
        stage: "Limitation After Ouster / Exclusion",
        limit: "12 years",
        detail: "Under Article 110 of the Limitation Act, a co-sharer excluded from joint family property has 12 years to sue.",
      },
      {
        stage: "Preliminary & Final Partition Decree",
        limit: "2 stages in civil court",
        detail: "Civil court first declares exact shares (preliminary decree), then divides property by metes and bounds (final decree).",
      },
    ],
    steps: [
      {
        title: "Verify whether the property is ancestral or self-acquired",
        description:
          "Collect title deeds, mutation entries (7/12 extract, Khata, Jamabandi, or Patta), and family tree records. Remember: once ancestral property is formally partitioned, each share becomes self-acquired in the hands of the recipient.",
      },
      {
        title: "Attempt a registered Family Settlement or Partition Deed",
        description:
          "If all co-sharers agree, executing and registering a Partition Deed before the Sub-Registrar is faster and far less expensive than litigation.",
      },
      {
        title: "Send a formal Legal Notice demanding partition",
        description:
          "If co-sharers refuse to divide the property or attempt to sell it without consent, issue a legal notice stating your share and demanding amicable partition.",
      },
      {
        title: "File a Civil Partition Suit with an interim injunction application",
        description:
          "File a partition suit in the Civil Court where the property is situated, accompanied by an application under Order 39 Rules 1 & 2 CPC to restrain illegal sale or third-party transfer during the case.",
      },
      {
        title: "Obtain Preliminary Decree, Final Decree, and Mutation",
        description:
          "After the court passes a preliminary decree declaring percentage shares, a court commissioner inspects the property for physical division (or auction if indivisible), leading to a final decree and revenue mutation.",
      },
    ],
    documents: [
      "Certified copies of title deeds / sale deeds / previous partition records",
      "Land revenue & municipal records (Jamabandi, 7/12 extract, Khata, tax receipts)",
      "Family genealogy / Legal Heirship Certificate or Succession Certificate",
      "Death certificates of deceased ancestors",
      "Copy of legal notice demanding partition and postal proof",
    ],
    landmarkCases: [
      {
        name: "Vineeta Sharma v. Rakesh Sharma",
        citation: "(2020) 9 SCC 1",
        principle:
          "3-Judge Bench held that a daughter is a coparcener by birth with equal rights as a son under Section 6, even if the father died before the 2005 Amendment took effect.",
      },
      {
        name: "Uttam v. Saubhag Singh",
        citation: "(2016) 4 SCC 68",
        principle:
          "Clarified that when joint family property devolves under Section 8 after death of a male Hindu, it ceases to be coparcenary property and is held as self-acquired property by the heirs.",
      },
    ],
    sections: [
      {
        id: "ancestral-vs-self-acquired",
        heading: "Ancestral Property vs. Self-Acquired Property",
        paragraphs: [
          "The most common misconception in Indian property disputes is assuming every property owned by a father is ancestral. A property purchased by a father with his own earnings, or received via a Will or Gift Deed, is generally his self-acquired property.",
          "An owner of self-acquired property has complete freedom to sell, gift, or bequeath it by Will to anyone. Children have no birthright to claim partition of a parent's self-acquired property during the parent's lifetime.",
        ],
      },
      {
        id: "non-hindu-laws",
        heading: "Note on Personal Laws Across Communities",
        paragraphs: [
          "The Hindu Succession Act, 1956 applies to Hindus, Buddhists, Jains, and Sikhs. Christian and Parsi succession is governed by the Indian Succession Act, 1925, while Muslim inheritance follows Muslim Personal Law (Shariat), which does not recognize the Mitakshara concept of birthright coparcenary.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a married daughter claim a share in her father's ancestral property?",
        answer:
          "Yes. Marital status does not affect a daughter's coparcenary rights. Under Section 6 of the Hindu Succession Act and Vineeta Sharma (2020), a married daughter has the exact same share as a son.",
      },
      {
        question: "Can a father sell ancestral property without his children's consent?",
        answer:
          "A Karta can alienate ancestral property only for legal necessity, benefit of the estate, or indispensable religious duties. Any sale without legal necessity or co-sharer consent can be challenged by coparceners in civil court.",
      },
      {
        question: "Can a father give away ancestral property through a Will?",
        answer:
          "He can bequeath only his own undivided share in the coparcenary property under Section 30 of the Hindu Succession Act, not the entire ancestral property belonging to other coparceners.",
      },
      {
        question: "What if the ancestral property was orally partitioned before 2004?",
        answer:
          "In Vineeta Sharma (2020), the Supreme Court held that a mere plea of oral partition cannot normally be accepted to defeat a daughter's right unless supported by contemporaneous public documentary evidence.",
      },
    ],
    relatedSlugs: [
      "tenant-eviction-security-deposit-india",
      "legal-notice-money-recovery-india",
      "mutual-consent-divorce-india",
    ],
  },
  {
    slug: "mutual-consent-divorce-india",
    title: "Mutual Consent Divorce Procedure in India (Section 13B Hindu Marriage Act)",
    shortTitle: "Mutual Consent Divorce (HMA 13B)",
    metaTitle: "Mutual Consent Divorce in India (Section 13B HMA): Steps, Timeline & Waiver",
    metaDescription:
      "Step-by-step guide to Mutual Consent Divorce in India under Section 13B of the Hindu Marriage Act: 1-year separation rule, First & Second Motion, 6-month cooling-off waiver (Amardeep Singh), alimony, and documents.",
    category: "Family Law",
    primaryStatutes: [
      "Section 13B, Hindu Marriage Act, 1955",
      "Section 28, Special Marriage Act, 1954",
      "Section 10A, Divorce Act, 1869",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "Under Section 13B of the Hindu Marriage Act, 1955, spouses who have lived separately for at least 1 year and mutually agree to dissolve their marriage can file a joint petition before the Family Court. It involves two court appearances (First Motion and Second Motion) separated by a 6-month cooling-off period, which the Family Court can waive in eligible cases following Amardeep Singh v. Harveen Kaur (2017).",
    statuteMappings: [
      {
        subject: "Mutual Consent Divorce (Hindu / Sikh / Jain / Buddhist)",
        currentProvision: "Section 13B, Hindu Marriage Act, 1955",
        note: "Requires 1 year separation + mutual agreement on alimony, custody, and assets.",
      },
      {
        subject: "Mutual Consent Divorce (Civil / Inter-faith Marriage)",
        currentProvision: "Section 28, Special Marriage Act, 1954",
        note: "Parallel procedure with 1-year separation and two-motion process.",
      },
      {
        subject: "Mutual Consent Divorce (Christian Marriage)",
        currentProvision: "Section 10A, Divorce Act, 1869",
        note: "Statutory 2-year separation period read down by several High Courts to 1 year.",
      },
      {
        subject: "Jurisdiction of Family Court",
        currentProvision: "Section 19, Hindu Marriage Act, 1955",
        note: "Filed where marriage was solemnized, where parties last resided together, or where the wife resides.",
      },
    ],
    keyTimelines: [
      {
        stage: "Mandatory Separation Before Filing",
        limit: "1 year or more",
        detail: "Parties must have lived separately (including under the same roof without marital cohabitation) for at least 1 year.",
      },
      {
        stage: "Cooling-Off Period (Between Motions)",
        limit: "6 to 18 months",
        detail: "Second Motion is filed between 6 and 18 months after First Motion, unless waived by the court.",
      },
      {
        stage: "Waiver of Cooling-Off Period",
        limit: "Possible after 1 week of First Motion",
        detail: "Under Amardeep Singh (2017), parties separated over 18 months with full settlement may apply for waiver.",
      },
    ],
    steps: [
      {
        title: "Finalize a written Memorandum of Understanding (MoU)",
        description:
          "Agree clearly in writing on permanent alimony / maintenance (or mutual waiver), return of stridhan and joint assets, child custody and visitation rights, and withdrawal of any pending cases.",
      },
      {
        title: "File the Joint First Motion Petition before the Family Court",
        description:
          "Submit the joint petition under Section 13B(1) with affidavits from both spouses, marriage proof, and the signed MoU at the Family Court having territorial jurisdiction.",
      },
      {
        title: "Record First Motion statements before the Judge",
        description:
          "Both spouses appear (in person or via court-permitted video conferencing) to confirm voluntary consent. The court passes the First Motion order.",
      },
      {
        title: "Observe the 6-month cooling-off period (or apply for waiver)",
        description:
          "Wait 6 months to allow reconciliation, or file a waiver application if you meet the Amardeep Singh criteria (over 18 months total separation, mediation failed, all financial/custody terms settled).",
      },
      {
        title: "Appear for Second Motion and collect the Divorce Decree",
        description:
          "Both parties reaffirm consent in the Second Motion under Section 13B(2). Upon satisfaction, the Family Court grants the final Decree of Divorce.",
      },
    ],
    documents: [
      "Marriage Registration Certificate or marriage invitation card + wedding photographs",
      "Address and identity proof of both spouses (Aadhaar, Passport, Voter ID)",
      "Signed Settlement Agreement / Memorandum of Understanding (MoU)",
      "Passport-sized photographs of both spouses",
      "Proof of living separately for at least 1 year (affidavit / separate address proofs)",
      "Income/asset declarations if required by local Family Court rules",
    ],
    landmarkCases: [
      {
        name: "Amardeep Singh v. Harveen Kaur",
        citation: "(2017) 8 SCC 746",
        principle:
          "Supreme Court held that the 6-month cooling-off period under Section 13B(2) is directory, not mandatory, and may be waived by the Family Court when all disputes are settled and reconciliation is impossible.",
      },
      {
        name: "Shilpa Sailesh v. Varun Sreenivasan",
        citation: "2023 INSC 468",
        principle:
          "5-Judge Constitution Bench affirmed the Supreme Court's power under Article 142 to grant divorce directly on irretrievable breakdown of marriage and waive the cooling-off period.",
      },
    ],
    sections: [
      {
        id: "cooling-off-waiver",
        heading: "When Can the 6-Month Cooling-Off Period Be Waived?",
        paragraphs: [
          "Following Amardeep Singh v. Harveen Kaur, a Family Court may waive the 6-month wait if four conditions are satisfied:",
        ],
        bullets: [
          "The statutory 1-year separation period plus 6 months (18 months total) has already elapsed before the first motion.",
          "All efforts at mediation and reconciliation have failed with no realistic chance of reunion.",
          "Parties have genuinely settled all issues including alimony, child custody, and property.",
          "Any further waiting period would only prolong their agony.",
        ],
      },
      {
        id: "withdrawal-of-consent",
        heading: "Can One Spouse Withdraw Consent Before the Second Motion?",
        paragraphs: [
          "Yes. Mutual consent must continue right up to the passing of the final decree. Either spouse may unilaterally withdraw consent before the Second Motion order is passed, in which case the Family Court cannot grant a mutual consent divorce.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does a mutual consent divorce take in India?",
        answer:
          "Typically 6 to 8 months including the statutory cooling-off period. If the Family Court waives the 6-month cooling-off period under Amardeep Singh guidelines, it can conclude in 1 to 2 months.",
      },
      {
        question: "Is alimony mandatory in a mutual consent divorce?",
        answer:
          "No. Both spouses are free to mutually agree on lump-sum permanent alimony, monthly maintenance, or zero alimony in their settlement agreement.",
      },
      {
        question: "Can NRIs file for mutual consent divorce without travelling twice?",
        answer:
          "Many Indian Family Courts permit filing through a valid Power of Attorney holder and recording statements via video conferencing with prior court leave.",
      },
      {
        question: "What counts as 'living separately' for 1 year?",
        answer:
          "It means not living as husband and wife. Even spouses staying under the same roof without marital cohabitation can satisfy the 1-year separation requirement.",
      },
    ],
    relatedSlugs: [
      "child-custody-maintenance-india",
      "domestic-violence-498a-bns-85-india",
      "ancestral-property-rights-india",
    ],
  },
  {
    slug: "consumer-court-complaint-india",
    title: "How to File a Consumer Court Complaint Online in India (E-Daakhil & CPA 2019)",
    shortTitle: "Consumer Court (E-Daakhil)",
    metaTitle: "Consumer Court Complaint Online in India (E-Daakhil): Fees, Limits & Steps",
    metaDescription:
      "Complete guide to filing a consumer complaint online in India via E-Daakhil under the Consumer Protection Act, 2019: revised ₹50 lakh / ₹2 crore pecuniary limits, court fees, documents, and timelines.",
    category: "Consumer Law",
    primaryStatutes: [
      "Consumer Protection Act, 2019 (Sections 34, 35, 47, 58, 69)",
      "Consumer Protection (Jurisdiction) Rules, 2021 (G.S.R. 912(E))",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "Under the Consumer Protection Act, 2019, any consumer facing defective goods, deficient services, e-commerce fraud, or unfair trade practices can file a complaint online through the government E-Daakhil portal (edaakhil.nic.in) from the district where they reside or work. Under the 2021 Jurisdiction Rules, District Commissions hear claims up to ₹50 lakh, State Commissions hear ₹50 lakh to ₹2 crore, and NCDRC hears claims above ₹2 crore.",
    statuteMappings: [
      {
        subject: "District Consumer Commission Jurisdiction",
        currentProvision: "Sec. 34 CPA 2019 + 2021 Rules",
        note: "Value of goods or services paid as consideration up to ₹50 lakh.",
      },
      {
        subject: "State Consumer Commission Jurisdiction",
        currentProvision: "Sec. 47 CPA 2019 + 2021 Rules",
        note: "Value of consideration above ₹50 lakh and up to ₹2 crore (plus appeals from District Commission).",
      },
      {
        subject: "National Commission (NCDRC) Jurisdiction",
        currentProvision: "Sec. 58 CPA 2019 + 2021 Rules",
        note: "Value of consideration exceeding ₹2 crore (plus appeals from State Commissions).",
      },
      {
        subject: "Limitation Period for Filing",
        currentProvision: "Section 69, CPA 2019",
        note: "2 years from the date the cause of action arose (condonable for sufficient cause).",
      },
    ],
    keyTimelines: [
      {
        stage: "Limitation Period",
        limit: "Within 2 years",
        detail: "Complaint must be filed within 2 years from the date the defect or deficiency occurred.",
      },
      {
        stage: "Admissibility Decision",
        limit: "Within 21 days",
        detail: "Under Section 36(2), the Commission normally decides admissibility within 21 days of filing.",
      },
      {
        stage: "Target Disposal Time",
        limit: "3 to 5 months",
        detail: "3 months where no lab testing is needed; 5 months if commodity testing is required.",
      },
      {
        stage: "Appeal to State Commission",
        limit: "Within 45 days",
        detail: "Aggrieved party may appeal a District Commission order within 45 days (with 50% statutory deposit if opposite party appeals).",
      },
    ],
    steps: [
      {
        title: "Send a written complaint or notice to the seller / service provider",
        description:
          "Raise a formal ticket or send a 15-day written notice by email and Speed Post detailing the defect/deficiency and the exact refund, replacement, or compensation sought. You can also log a grievance on the National Consumer Helpline (1915 / consumerhelpline.gov.in).",
      },
      {
        title: "Identify the right Consumer Commission (Pecuniary & Territorial)",
        description:
          "Jurisdiction is based strictly on the actual consideration paid (not the compensation claimed): up to ₹50 lakh goes to the District Commission. Under CPA 2019, you can file in the district where you live or work.",
      },
      {
        title: "Prepare your Complaint Bundle (PDFs)",
        description:
          "Draft the Index, List of Dates, Memo of Parties, Complaint Petition with supporting affidavit, and annexures (invoice, warranty card, screenshots, notice, and replies).",
      },
      {
        title: "Register and file online via E-Daakhil (edaakhil.nic.in)",
        description:
          "Create a complainant account on the official E-Daakhil portal, select the appropriate Commission, upload your PDF bundle, and pay the nominal prescribed fee online (no fee for claims up to ₹5 lakh).",
      },
      {
        title: "Attend admission, mediation, or hearing",
        description:
          "Once admitted, notice is issued to the opposite party. You may argue the case yourself (in person) or engage an advocate.",
      },
    ],
    documents: [
      "Tax invoice, payment receipt, UPI/card statement, or booking agreement",
      "Warranty card, terms of service, or product brochure",
      "Copies of emails, chat transcripts, or complaint tickets with customer support",
      "Copy of written legal notice and postal/email delivery proof",
      "Signed complaint petition with verifying affidavit and identity proof",
    ],
    landmarkCases: [
      {
        name: "Experion Developers Pvt. Ltd. v. Sushma Ashok Shiroor",
        citation: "2022 LiveLaw (SC) 352",
        principle:
          "Supreme Court affirmed that homebuyers can choose remedies under the Consumer Protection Act alongside RERA, and upheld fair interest compensation for delayed possession.",
      },
      {
        name: "Lucknow Development Authority v. M.K. Gupta",
        citation: "(1994) 1 SCC 243",
        principle:
          "Established that statutory housing/service bodies are accountable under consumer law for deficiency in service and mental harassment.",
      },
    ],
    sections: [
      {
        id: "court-fee-structure",
        heading: "Consumer Court Filing Fee Structure (2019 Act)",
        paragraphs: [
          "Consumer commissions are designed to be affordable for ordinary citizens. There is zero filing fee for claims where the value of goods or services paid is up to ₹5 lakh.",
        ],
        bullets: [
          "Up to ₹5 lakh: Nil (₹0)",
          "Above ₹5 lakh up to ₹10 lakh: ₹200",
          "Above ₹10 lakh up to ₹20 lakh: ₹400",
          "Above ₹20 lakh up to ₹50 lakh: ₹1,000",
          "Above ₹50 lakh up to ₹1 crore (State Commission): ₹2,000",
          "Above ₹1 crore up to ₹2 crore (State Commission): ₹4,000",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a lawyer to file a consumer court case in India?",
        answer:
          "No. A consumer can file and argue a complaint in person (or through an authorized representative) before the District, State, or National Commission, though hiring an advocate can help in complex or high-value disputes.",
      },
      {
        question: "Can I file a case against an e-commerce company from my home city?",
        answer:
          "Yes. Under Section 34(2)(d) of the Consumer Protection Act, 2019, you can file before the District Commission where you reside or personally work for gain, regardless of where the seller's head office is located.",
      },
      {
        question: "Is pecuniary jurisdiction calculated on the product price or total compensation claimed?",
        answer:
          "Under the 2019 Act, pecuniary jurisdiction is calculated strictly on the value of goods or services actually paid as consideration, not the extra compensation claimed.",
      },
      {
        question: "Can I file a consumer complaint for a purchase made for commercial resale?",
        answer:
          "No. Goods bought for resale or commercial purposes are excluded unless purchased exclusively for earning a livelihood by means of self-employment.",
      },
    ],
    relatedSlugs: [
      "legal-notice-money-recovery-india",
      "cheque-bounce-section-138-ni-act",
      "tenant-eviction-security-deposit-india",
    ],
  },
];
