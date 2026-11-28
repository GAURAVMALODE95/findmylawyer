import type { LegalGuide } from "@/data/guides/types";

export const GUIDES_BATCH_2: LegalGuide[] = [
  {
    slug: "unpaid-salary-wrongful-termination-india",
    title: "Unpaid Salary, Notice Period & Wrongful Termination Laws in India",
    shortTitle: "Unpaid Salary & Termination",
    metaTitle: "Unpaid Salary & Wrongful Termination in India: Legal Remedies & Labour Rights",
    metaDescription:
      "Know your legal rights for unpaid salary, full and final (F&F) settlement, notice period, employment bonds, gratuity, and wrongful termination in India.",
    category: "Labour & Employment",
    primaryStatutes: [
      "Payment of Wages Act, 1936 / Code on Wages, 2019",
      "Industrial Disputes Act, 1947",
      "Payment of Gratuity Act, 1972 & State Shops & Establishments Acts",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "An employer in India cannot withhold earned wages, statutory PF, or eligible gratuity after resignation or termination. Depending on your role ('workman' vs managerial/supervisory), you can recover unpaid salary and challenge illegal termination by sending a legal notice, filing a complaint before the Labour Commissioner (or Samadhan portal), or filing a civil recovery suit under Order 37 CPC.",
    statuteMappings: [
      {
        subject: "Timely Payment of Wages & Deductions",
        currentProvision: "Payment of Wages Act, 1936 / Code on Wages, 2019",
        note: "Prohibits arbitrary salary withholding; sets statutory timelines for wage payment.",
      },
      {
        subject: "Wrongful Retrenchment / Dismissal (Workmen)",
        currentProvision: "Sections 2A & 25F, Industrial Disputes Act, 1947",
        note: "Requires 1 month notice (or pay in lieu) and retrenchment compensation for covered workmen.",
      },
      {
        subject: "Statutory Gratuity",
        currentProvision: "Section 4 & 7, Payment of Gratuity Act, 1972",
        note: "Payable after 5 years of continuous service within 30 days of separation, with interest on delay.",
      },
      {
        subject: "Restraint of Trade / Employment Bonds",
        currentProvision: "Section 27 & 74, Indian Contract Act, 1872",
        note: "Post-employment non-compete clauses are generally void; bonds are enforceable only for reasonable actual training loss.",
      },
    ],
    keyTimelines: [
      {
        stage: "Gratuity Payout Deadline",
        limit: "Within 30 days",
        detail: "Employer must pay gratuity within 30 days of it becoming payable; delay attracts statutory interest.",
      },
      {
        stage: "Industrial Dispute for Dismissal",
        limit: "Within 3 years",
        detail: "Under Section 2A(3) of the Industrial Disputes Act, an individual workman may approach Labour Court within 3 years.",
      },
      {
        stage: "Civil Suit for Unpaid Salary",
        limit: "Within 3 years",
        detail: "Under Article 7 of the Limitation Act, a civil recovery suit for unpaid wages must be filed within 3 years.",
      },
    ],
    steps: [
      {
        title: "Collect written proof of employment and unpaid dues",
        description:
          "Download your appointment letter, salary slips, Form 16, EPF passbook, resignation/termination email, and written F&F correspondence before losing access to company email.",
      },
      {
        title: "Send a formal written reminder to HR and management",
        description:
          "Put your itemized dues (pending salary, leave encashment, reimbursements, gratuity, relieving letter) on record via personal email and give a clear 7–15 day window.",
      },
      {
        title: "Issue a Legal Notice through an advocate",
        description:
          "A formal legal notice citing applicable labour statutes and contract breach resolves a large share of corporate F&F disputes without court proceedings.",
      },
      {
        title: "Approach the Labour Commissioner or Civil Court",
        description:
          "If you qualify as a 'workman' or are covered under your State Shops & Establishments Act, file a claim before the Labour Commissioner (or central Samadhan portal). Managerial employees can file a summary civil suit under Order 37 CPC.",
      },
      {
        title: "Escalate PF or Gratuity defaults separately",
        description:
          "File an EPFiGMS grievance for unpaid Provident Fund contributions and an application before the Controlling Authority under the Payment of Gratuity Act for unpaid gratuity.",
      },
    ],
    documents: [
      "Offer letter, appointment letter, and any signed employment agreement / bond",
      "Last 6 months' salary slips and bank statements showing salary credits",
      "Resignation acceptance email or termination letter",
      "Full and Final (F&F) statement or HR email correspondence",
      "EPF UAN passbook and Form 16",
    ],
    landmarkCases: [
      {
        name: "Percept D'Mark (India) Pvt. Ltd. v. Zaheer Khan",
        citation: "(2006) 4 SCC 227",
        principle:
          "Supreme Court reaffirmed that post-termination restrictive covenants restraining an employee from joining a competitor are void under Section 27 of the Indian Contract Act.",
      },
      {
        name: "Niranjan Shankar Golikari v. Century Spinning & Mfg. Co.",
        citation: "AIR 1967 SC 1098",
        principle:
          "Held that while restrictions during employment may be valid, post-employment restraint is invalid and any bond compensation must reflect actual reasonable loss, not a penalty.",
      },
    ],
    sections: [
      {
        id: "employment-bonds",
        heading: "Are Employment Bonds Legal in India?",
        paragraphs: [
          "An employer cannot force an employee to continue working against their will. Under Section 74 of the Indian Contract Act, a bond clause is enforceable only to the extent of proving actual, reasonable expenditure incurred by the employer on specialized training — never as an arbitrary punitive penalty.",
        ],
      },
      {
        id: "notice-period-buyout",
        heading: "Notice Period Rules & Relieving Letters",
        paragraphs: [
          "Notice period obligations are governed by your appointment letter and State Shops & Establishments rules. If your contract provides for notice pay in lieu of serving the notice period, the employer cannot arbitrarily withhold earned past salary beyond the contractually agreed notice-pay adjustment.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can an employer withhold my earned salary if I resign without serving full notice?",
        answer:
          "An employer may deduct only the contractually agreed notice-period pay in lieu of unserved notice (where provided in the appointment letter), not forfeit all earned wages arbitrarily.",
      },
      {
        question: "Can a company sue me for joining a competitor?",
        answer:
          "Post-employment non-compete clauses are generally unenforceable in India under Section 27 of the Indian Contract Act, though you must still respect confidentiality and trade-secret obligations.",
      },
      {
        question: "How long do I have to claim unpaid salary in India?",
        answer:
          "For a civil recovery suit, the limitation period is 3 years from the date the salary became due. Labour Authority claims have shorter statutory timelines (typically 1 year, condonable for sufficient cause).",
      },
      {
        question: "Can my employer refuse to give an experience or relieving letter?",
        answer:
          "While Indian statutes do not uniformly mandate an experience certificate for all private roles, withholding earned salary or statutory PF/Form 16 as leverage is unlawful and can be challenged.",
      },
    ],
    relatedSlugs: [
      "legal-notice-money-recovery-india",
      "consumer-court-complaint-india",
      "cheque-bounce-section-138-ni-act",
    ],
  },
  {
    slug: "child-custody-maintenance-india",
    title: "Child Custody & Maintenance Laws in India (BNSS Sec. 144 / CrPC 125)",
    shortTitle: "Child Custody & Maintenance",
    metaTitle: "Child Custody & Maintenance Laws in India (Section 144 BNSS / 125 CrPC)",
    metaDescription:
      "Guide to child custody (physical, joint, visitation) and maintenance laws in India under Section 144 BNSS (formerly Section 125 CrPC), Hindu Minority & Guardianship Act, and Rajnesh v. Neha.",
    category: "Family Law",
    primaryStatutes: [
      "Section 144 BNSS, 2023 (formerly Sec. 125 CrPC)",
      "Guardians and Wards Act, 1890",
      "Hindu Minority and Guardianship Act, 1956 (Section 6)",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "In all child custody disputes in India, the paramount consideration of the Family Court is the welfare and best interest of the child — not the competing legal rights of either parent. For financial support, wives, minor children, and dependent parents can claim monthly maintenance under Section 144 of BNSS, 2023 (formerly Section 125 CrPC), regardless of religion.",
    statuteMappings: [
      {
        subject: "Secular Maintenance (Wife, Children, Parents)",
        currentProvision: "Section 144 BNSS, 2023",
        formerProvision: "Section 125 CrPC, 1973",
        note: "Applies across all religions; includes interim maintenance during pending proceedings.",
      },
      {
        subject: "Alteration & Enforcement of Maintenance",
        currentProvision: "Sections 146 & 147 BNSS, 2023",
        formerProvision: "Sections 127 & 128 CrPC, 1973",
        note: "Allows modification on change of circumstances and recovery of arrears.",
      },
      {
        subject: "Guardianship & Custody Petitions",
        currentProvision: "Sections 7, 12 & 25, Guardians and Wards Act, 1890",
        note: "Secular law governing custody, interim custody, and visitation across India.",
      },
      {
        subject: "Custody of Child Under 5 Years (Hindu Law)",
        currentProvision: "Section 6(a), Hindu Minority & Guardianship Act, 1956",
        note: "Custody of a minor under 5 years ordinarily remains with the mother.",
      },
    ],
    keyTimelines: [
      {
        stage: "Mandatory Income & Assets Affidavit",
        limit: "At filing / first reply",
        detail: "Under Rajnesh v. Neha (2020), both spouses must file standardized financial disclosure affidavits.",
      },
      {
        stage: "Interim Maintenance Order",
        limit: "Within 60 days (statutory goal)",
        detail: "Section 144(1) proviso directs courts to endeavour to dispose of interim maintenance within 60 days of notice.",
      },
      {
        stage: "Effective Date of Maintenance",
        limit: "From date of application",
        detail: "Supreme Court mandated that maintenance is ordinarily awarded from the date the petition was filed.",
      },
    ],
    steps: [
      {
        title: "Determine the appropriate Family Court jurisdiction",
        description:
          "A custody petition is filed where the minor child ordinarily resides. A maintenance petition under Section 144 BNSS may be filed where the wife/child resides or where the respondent resides.",
      },
      {
        title: "File Custody / Visitation or Section 144 BNSS Maintenance Petition",
        description:
          "Clearly state the child's daily routine, schooling, emotional well-being, and monthly expenses. Seek interim visitation or interim maintenance if urgent relief is needed.",
      },
      {
        title: "Submit the Rajnesh v. Neha Income & Assets Affidavit",
        description:
          "Attach truthful disclosures of income, bank statements, ITRs, liabilities, and child expenses as mandated by the Supreme Court.",
      },
      {
        title: "Participate in Court-Annexed Mediation & Child Interaction",
        description:
          "Family Courts routinely refer parents to mediation to design a parenting plan. If the child is old enough to form an intelligent preference, the Judge may interact with the child in chambers.",
      },
      {
        title: "Obtain Interim & Final Orders",
        description:
          "Courts may award sole custody with structured visitation, joint custody, and monthly maintenance payable from the date of filing.",
      },
    ],
    documents: [
      "Child's birth certificate and school enrollment / fee receipts",
      "Marriage proof and residence proof of the child",
      "Standardized Income, Assets & Liabilities Affidavit (Rajnesh v. Neha format)",
      "Last 3 years' Income Tax Returns (ITR), salary slips, and bank statements",
      "Medical, tuition, and regular child-care expense receipts",
    ],
    landmarkCases: [
      {
        name: "Rajnesh v. Neha",
        citation: "(2021) 2 SCC 324",
        principle:
          "Laid down comprehensive national guidelines for maintenance: mandatory financial affidavits, award from date of application, and adjustment across overlapping statutes.",
      },
      {
        name: "Gaurav Nagpal v. Sumedha Nagpal",
        citation: "(2009) 1 SCC 42",
        principle:
          "Reiterated that the welfare of the child — moral, educational, and emotional — is the supreme consideration in custody cases, overriding strict statutory guardianship claims.",
      },
    ],
    sections: [
      {
        id: "types-of-custody",
        heading: "Types of Child Custody Awarded by Indian Courts",
        paragraphs: [
          "Indian Family Courts increasingly favour balanced parenting arrangements that keep both parents meaningfully involved in the child's upbringing.",
        ],
        bullets: [
          "Physical Custody: The child lives primarily with one parent while the other receives regular weekend, holiday, and video-call visitation.",
          "Joint Custody: Both parents share physical time and major decisions (education, healthcare) cooperatively.",
          "Legal Custody: Authority to make long-term decisions regarding the child's schooling, medical care, and upbringing.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a mother automatically get custody of a child under 5 years?",
        answer:
          "Under Section 6(a) of the Hindu Minority and Guardianship Act, custody of a child below 5 years ordinarily remains with the mother, unless compelling evidence shows it would harm the child's welfare.",
      },
      {
        question: "Can a non-working mother without her own house still get child custody?",
        answer:
          "Yes. Financial superiority of the father does not automatically defeat a mother's custody claim; the court can award custody to the mother and direct the father to pay child maintenance.",
      },
      {
        question: "Can a father get visitation or custody even without filing for divorce?",
        answer:
          "Yes. Either parent can file an independent custody or visitation petition under the Guardians and Wards Act, 1890 without filing for divorce.",
      },
      {
        question: "Can maintenance be claimed under both DV Act and Section 144 BNSS?",
        answer:
          "Yes, you may apply under multiple laws, but under Rajnesh v. Neha you must disclose prior proceedings so the court adjusts or sets off overlapping maintenance amounts.",
      },
    ],
    relatedSlugs: [
      "mutual-consent-divorce-india",
      "domestic-violence-498a-bns-85-india",
      "ancestral-property-rights-india",
    ],
  },
  {
    slug: "tenant-eviction-security-deposit-india",
    title: "Tenant Eviction, Rent Agreement & Security Deposit Disputes in India",
    shortTitle: "Tenant Eviction & Deposit Disputes",
    metaTitle: "Tenant Eviction & Security Deposit Law in India: Notice, Rights & Recovery",
    metaDescription:
      "Legal guide for landlords and tenants in India: lawful eviction process under Section 106 Transfer of Property Act and State Rent Acts, unlawful lockout protection, and recovering withheld security deposits.",
    category: "Property Law",
    primaryStatutes: [
      "Sections 105–111, Transfer of Property Act, 1882",
      "Registration Act, 1908 (Section 17)",
      "Applicable State Rent Control / Tenancy Acts",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "In India, a landlord cannot forcibly evict a tenant, change locks, or disconnect electricity/water without a court or Rent Authority eviction order. Conversely, a landlord can lawfully terminate a tenancy by serving a written notice under the lease terms or Section 106 of the Transfer of Property Act, 1882, and filing an eviction suit on statutory grounds. Tenants whose security deposit is unlawfully withheld can recover it via legal notice and civil suit.",
    statuteMappings: [
      {
        subject: "Termination Notice for Month-to-Month Lease",
        currentProvision: "Section 106, Transfer of Property Act, 1882",
        note: "15 days' written notice for residential/non-agricultural leases in absence of a contract to the contrary.",
      },
      {
        subject: "Mandatory Lease Registration",
        currentProvision: "Section 17(1)(d), Registration Act, 1908",
        note: "Leases for 12 months or longer must be registered; hence 11-month Leave & License agreements are common.",
      },
      {
        subject: "State Rent Control & Tenancy Laws",
        currentProvision: "State-specific Rent Acts (e.g., Maharashtra, Delhi, Tamil Nadu)",
        note: "Governs protected tenancies, Rent Authorities, eviction grounds, and deposit caps in states that adopted the Model Tenancy Act.",
      },
    ],
    keyTimelines: [
      {
        stage: "Notice to Quit (Monthly Tenancy)",
        limit: "15 days (or per agreement)",
        detail: "Written notice terminating tenancy under Section 106 TPA or the agreed notice clause (often 1–2 months).",
      },
      {
        stage: "Security Deposit Refund",
        limit: "At handover / within 30 days",
        detail: "Refundable upon vacating and key handover after itemized deductions for unpaid rent or damage beyond normal wear and tear.",
      },
      {
        stage: "Limitation for Deposit / Rent Recovery",
        limit: "3 years",
        detail: "Civil recovery suit for unpaid rent or withheld security deposit must be filed within 3 years.",
      },
    ],
    steps: [
      {
        title: "Review the Rent / Leave & License Agreement carefully",
        description:
          "Check the lock-in period, notice period, security deposit refund clause, painting/wear-and-tear terms, and whether the agreement is stamped and registered.",
      },
      {
        title: "Document property condition and payments",
        description:
          "Keep bank transfer proofs for rent and deposit, written notice of vacating, utility bill clearances, and timestamped photos/videos of the premises at move-in and move-out.",
      },
      {
        title: "Serve a formal Legal Notice",
        description:
          "Landlords must serve a clear termination/eviction notice stating arrears or breach; tenants seeking a withheld deposit should send a 15-day demand notice with itemized proof of handover.",
      },
      {
        title: "File before the Rent Authority / Rent Controller or Civil Court",
        description:
          "If unresolved, the landlord files an eviction petition (or Leave & License competent authority application in states like Maharashtra), while a tenant files a civil recovery suit (Order 37 CPC / Small Causes Court).",
      },
    ],
    documents: [
      "Signed Rent Agreement or registered Leave & License Agreement",
      "Bank statements / UPI proofs of security deposit and monthly rent payments",
      "Move-in / move-out photographs and signed key handover acknowledgement",
      "Copies of electricity, water, and society maintenance receipts",
      "Written termination notice or deposit demand notice with postal tracking",
    ],
    landmarkCases: [
      {
        name: "Rame Gowda v. M. Varadappa Naidu",
        citation: "(2004) 1 SCC 769",
        principle:
          "Supreme Court held that even a person in settled possession cannot be dispossessed by force except in accordance with due process of law.",
      },
      {
        name: "Anthony v. K.C. Ittoop & Sons",
        citation: "(2000) 6 SCC 394",
        principle:
          "Clarified that an unregistered lease exceeding 1 year still creates a month-to-month tenancy by conduct and rent acceptance, requiring lawful eviction procedure.",
      },
    ],
    sections: [
      {
        id: "valid-eviction-grounds",
        heading: "Recognized Legal Grounds for Tenant Eviction",
        paragraphs: [
          "Where State Rent Acts apply, landlords typically must prove a statutory ground for eviction, while non-protected / expired Leave & License tenancies follow contractual and TPA rules.",
        ],
        bullets: [
          "Wilful default in paying rent or agreed maintenance charges.",
          "Unauthorized sub-letting or illegal commercial use of residential premises.",
          "Material damage to the property or nuisance to neighbours.",
          "Bona fide personal requirement of the landlord or immediate family.",
          "Expiry of fixed-term Leave & License agreement after due notice.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a landlord cut off electricity or change locks if rent is delayed?",
        answer:
          "No. Disconnecting essential utilities or locking out a tenant without a court order is illegal. A tenant can seek an urgent civil injunction and police assistance.",
      },
      {
        question: "Can a landlord deduct painting charges from the security deposit?",
        answer:
          "Only if expressly agreed in the signed rent agreement or if there is actual damage beyond ordinary wear and tear; arbitrary deductions without receipts can be challenged.",
      },
      {
        question: "Is an 11-month notarized rent agreement valid in court?",
        answer:
          "Yes. Leases under 12 months do not require compulsory registration under Section 17 of the Registration Act and are admissible when properly stamped.",
      },
      {
        question: "How can a tenant recover a security deposit if the landlord stops responding?",
        answer:
          "Send a formal 15-day legal notice through an advocate via Speed Post/email, and if unpaid, file a summary recovery suit under Order 37 CPC (or before the Small Causes Court / Rent Authority).",
      },
    ],
    relatedSlugs: [
      "ancestral-property-rights-india",
      "legal-notice-money-recovery-india",
      "consumer-court-complaint-india",
    ],
  },
  {
    slug: "legal-notice-money-recovery-india",
    title: "How to Send a Legal Notice & File a Money Recovery Suit in India (Order 37 CPC)",
    shortTitle: "Legal Notice & Money Recovery",
    metaTitle: "How to Send a Legal Notice & Money Recovery Suit in India (Order 37 CPC)",
    metaDescription:
      "Step-by-step guide to sending a legal notice in India and filing a fast-track summary money recovery suit under Order 37 CPC: mandatory ingredients, 3-year limitation, court fees, and MSME remedies.",
    category: "Civil & Recovery",
    primaryStatutes: [
      "Order 37, Code of Civil Procedure, 1908 (Summary Suits)",
      "Section 80 CPC (Notice to Government / Public Officers)",
      "Limitation Act, 1963 (3-Year Recovery Limitation)",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 7,
    directAnswer:
      "A legal notice is a formal written communication sent through an advocate informing the opposite party of your legal claim and giving them a fixed period (typically 15 to 30 days) to pay or settle before court action. If money owed under a written contract, invoice, or promissory note remains unpaid, you can file a fast-track Summary Suit under Order 37 CPC within 3 years.",
    statuteMappings: [
      {
        subject: "Summary Money Recovery Suit",
        currentProvision: "Order 37, Code of Civil Procedure, 1908",
        note: "Faster civil procedure for debts based on written contracts, bills of exchange, hundis, or promissory notes.",
      },
      {
        subject: "Mandatory Notice to Government Bodies",
        currentProvision: "Section 80, Code of Civil Procedure, 1908",
        note: "Requires 2 months' prior written notice before suing the Government or a public officer.",
      },
      {
        subject: "Limitation Period for Money Recovery",
        currentProvision: "Articles 19–26, Limitation Act, 1963",
        note: "3 years from the date the debt became due (extended by written acknowledgement under Section 18).",
      },
      {
        subject: "MSME Delayed Payment Recovery",
        currentProvision: "Section 18, MSMED Act, 2006",
        note: "Registered Micro & Small Enterprises can claim principal + compound interest via MSEFC Facilitation Council.",
      },
    ],
    keyTimelines: [
      {
        stage: "Notice Response Window",
        limit: "15 to 30 days",
        detail: "15 days for Section 138 NI Act and routine recovery; 60 days (2 months) for Section 80 CPC government notices.",
      },
      {
        stage: "Limitation to File Recovery Suit",
        limit: "Within 3 years",
        detail: "Counted from the date payment fell due, last part-payment, or written acknowledgement of debt.",
      },
      {
        stage: "Defendant Appearance in Order 37 Suit",
        limit: "Within 10 days of summons",
        detail: "Unlike ordinary suits, the defendant must enter appearance within 10 days and seek 'leave to defend'.",
      },
    ],
    steps: [
      {
        title: "Verify limitation and gather written debt proof",
        description:
          "Ensure the claim is within 3 years and compile bank transfer records, invoices, loan agreements, WhatsApp/email admissions, or promissory notes.",
      },
      {
        title: "Draft the Legal Notice with all essential ingredients",
        description:
          "Include exact party details, chronological facts, exact principal and interest claimed, statutory basis, a clear deadline (usually 15 days), and a statement that civil/criminal action will follow upon default.",
      },
      {
        title: "Dispatch via Registered Post AD / Speed Post",
        description:
          "Send the signed notice on advocate letterhead by Registered Post AD / Speed Post (and email/WhatsApp as additional proof) and preserve the postal receipt and tracking delivery report.",
      },
      {
        title: "Evaluate the reply or proceed to Order 37 CPC / Civil Suit",
        description:
          "If the debtor replies with a settlement proposal, record it in writing. If they ignore or deny a documented debt, file a Summary Suit under Order 37 CPC (or Commercial Court suit if commercial dispute exceeds ₹3 lakh).",
      },
    ],
    documents: [
      "Signed agreement, promissory note, invoice, or ledger statement",
      "Bank transfer / NEFT / RTGS / UPI transaction proofs",
      "Written debt acknowledgements (emails, WhatsApp chats, letters)",
      "Copy of the legal notice, postal receipt, and delivery confirmation",
      "Udyam Registration Certificate (if claiming via MSME Facilitation Council)",
    ],
    landmarkCases: [
      {
        name: "IDBI Trusteeship Services Ltd. v. Hubtown Ltd.",
        citation: "(2017) 1 SCC 568",
        principle:
          "Supreme Court laid down clear tests for granting or refusing 'leave to defend' in Order 37 CPC summary suits — frivolous or sham defences do not warrant unconditional leave.",
      },
    ],
    sections: [
      {
        id: "choosing-right-remedy",
        heading: "Choosing the Fastest Recovery Forum in India",
        paragraphs: [
          "Selecting the right legal forum saves years of delay:",
        ],
        bullets: [
          "Bounced cheque available: Section 138 NI Act criminal complaint + parallel Order 37 CPC suit.",
          "Written loan/invoice debt: Order 37 CPC Summary Suit (or Commercial Court if B2B dispute ≥ ₹3 lakh).",
          "Registered MSME supplier: MSEFC conciliation/arbitration under Section 18 MSMED Act.",
          "Consumer refund / defective service: District Consumer Commission via E-Daakhil.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it mandatory to hire a lawyer to send a legal notice?",
        answer:
          "While a person can technically send a written demand notice themselves, sending a legal notice drafted and signed by an enrolled advocate carries stronger evidentiary weight and avoids technical defects.",
      },
      {
        question: "Can I send a legal notice via WhatsApp or email?",
        answer:
          "Yes, courts recognize electronic delivery as supplementary proof, but you should always dispatch via Registered Post AD / Speed Post as the primary mode of service.",
      },
      {
        question: "Can I recover money lent to a friend without a written agreement?",
        answer:
          "Yes, if you have bank/UPI transfer records plus supporting messages, emails, or witnesses showing it was a repayable loan (not a gift), you can file an ordinary civil recovery suit within 3 years.",
      },
      {
        question: "What happens if someone ignores a legal notice?",
        answer:
          "Ignoring a legal notice is not a crime by itself, but it allows the sender to immediately file a civil suit or criminal complaint and place the unanswered notice on record before the court.",
      },
    ],
    relatedSlugs: [
      "cheque-bounce-section-138-ni-act",
      "unpaid-salary-wrongful-termination-india",
      "tenant-eviction-security-deposit-india",
    ],
  },
  {
    slug: "domestic-violence-498a-bns-85-india",
    title: "Domestic Violence Act & Section 85 BNS (Formerly 498A IPC): Rights & Legal Remedies",
    shortTitle: "Domestic Violence & BNS 85 (498A)",
    metaTitle: "Domestic Violence Act & Section 85 BNS (Old 498A IPC): Rights, Process & Bail",
    metaDescription:
      "Clear, balanced guide to the Protection of Women from Domestic Violence Act (PWDVA 2005) and Section 85 & 86 BNS (formerly Section 498A IPC): protection orders, residence rights, police safeguards, and remedies.",
    category: "Family Law",
    primaryStatutes: [
      "Protection of Women from Domestic Violence Act, 2005 (PWDVA)",
      "Sections 85 & 86, Bharatiya Nyaya Sanhita, 2023 (formerly Sec. 498A IPC)",
      "Section 35 BNSS, 2023 (formerly Sec. 41A CrPC)",
    ],
    lastUpdated: "2026-11-28",
    readingMinutes: 8,
    directAnswer:
      "Indian law provides two distinct remedies for domestic abuse: civil protection under the Protection of Women from Domestic Violence Act, 2005 (for protection orders, right to reside in the shared household, monetary relief, and custody) and criminal prosecution under Section 85 of BNS, 2023 (formerly Section 498A IPC) for cruelty by a husband or his relatives. For accused persons, mandatory Arnesh Kumar / Section 35 BNSS notice safeguards and Section 482 BNSS anticipatory bail apply.",
    statuteMappings: [
      {
        subject: "Cruelty by Husband or Relatives",
        currentProvision: "Sections 85 & 86 BNS, 2023",
        formerProvision: "Section 498A IPC, 1860",
        note: "Sec. 85 prescribes up to 3 years imprisonment + fine; Sec. 86 defines physical/mental cruelty and dowry harassment.",
      },
      {
        subject: "Criminal Breach of Trust (Stridhan)",
        currentProvision: "Section 316(2) BNS, 2023",
        formerProvision: "Section 406 IPC, 1860",
        note: "Applies where stridhan entrusted to husband or in-laws is dishonestly misappropriated.",
      },
      {
        subject: "Civil Protection, Residence & Monetary Relief",
        currentProvision: "Sections 12, 18–23, PWDVA 2005",
        note: "Civil Magistrate remedies covering physical, verbal, emotional, sexual, and economic abuse.",
      },
      {
        subject: "Arrest Safeguards & Pre-Arrest Bail",
        currentProvision: "Sections 35 & 482 BNSS, 2023",
        formerProvision: "Sections 41A & 438 CrPC, 1973",
        note: "Prevents mechanical arrests and allows seeking anticipatory bail from Sessions/High Court.",
      },
    ],
    keyTimelines: [
      {
        stage: "First Hearing under DV Act",
        limit: "Within 3 days of filing",
        detail: "Under Section 12(4) PWDVA, the Magistrate must fix the first date of hearing ordinarily within 3 days.",
      },
      {
        stage: "Disposal Goal under DV Act",
        limit: "Within 60 days",
        detail: "Section 12(5) directs Magistrates to endeavour to dispose of DV applications within 60 days.",
      },
      {
        stage: "Police Notice Before Arrest (Sec. 85 BNS)",
        limit: "Mandatory under Sec. 35(3) BNSS",
        detail: "Because maximum punishment is 3 years, police must follow Arnesh Kumar guidelines before any arrest.",
      },
    ],
    steps: [
      {
        title: "Ensure immediate safety and preserve evidence",
        description:
          "In an emergency, call 112 (Emergency) or 181 (Women's Helpline). Preserve medical reports (MLC), photographs, abusive messages, call logs, and list of stridhan items.",
      },
      {
        title: "Choose civil DV Act relief, criminal FIR, or both",
        description:
          "For fast protection orders, right to stay in the shared household, and monthly monetary relief, file a Domestic Incident Report (DIR) via a Protection Officer or file directly before the Magistrate under Section 12 PWDVA. For criminal cruelty/dowry harassment, file a police complaint under Section 85 BNS.",
      },
      {
        title: "Seek Interim Ex-Parte Relief under Section 23 PWDVA",
        description:
          "Where immediate harm or dispossession is threatened, the Magistrate can pass interim protection, residence, and maintenance orders.",
      },
      {
        title: "Legal safeguards for respondents / accused persons",
        description:
          "Anyone receiving a CAW Cell / police notice should cooperate with the inquiry under Section 35(3) BNSS, preserve contemporaneous evidence, and consult an advocate regarding anticipatory bail (Section 482 BNSS) or mediation.",
      },
    ],
    documents: [
      "Marriage certificate / wedding photos and identity proofs",
      "Medical / MLC reports or hospital prescriptions (if physical injury occurred)",
      "Written chronology of incidents with dates, witnesses, and messages/emails",
      "List and bills of stridhan / gifts given at marriage",
      "Income and assets disclosure affidavit (for monetary relief / maintenance)",
    ],
    landmarkCases: [
      {
        name: "Satish Chander Ahuja v. Sneha Ahuja",
        citation: "(2021) 1 SCC 414",
        principle:
          "3-Judge Bench broadened the meaning of 'shared household' under the DV Act, affirming a woman's right to reside in the shared matrimonial home even if owned by in-laws.",
      },
      {
        name: "Arnesh Kumar v. State of Bihar",
        citation: "(2014) 8 SCC 273",
        principle:
          "Prohibited automatic arrest in 498A (now Section 85 BNS) cases and mandated compliance with Section 41A CrPC (now Section 35(3) BNSS) notice procedures.",
      },
      {
        name: "Dara Lakshmi Narayana v. State of Telangana",
        citation: "2024 INSC 953",
        principle:
          "Supreme Court cautioned against roping in distant relatives through vague, omnibus allegations while affirming serious protection for genuine victims of cruelty.",
      },
    ],
    sections: [
      {
        id: "dv-vs-bns85",
        heading: "Key Difference: DV Act (2005) vs. Section 85 BNS (498A IPC)",
        paragraphs: [
          "The DV Act is primarily a civil, protective law covering physical, emotional, verbal, sexual, and economic abuse — including live-in relationships in the nature of marriage — and delivers practical remedies like residence and maintenance orders.",
          "Section 85 BNS (formerly 498A IPC) is a criminal offence focused on wilful cruelty or dowry harassment by a husband or his relatives. Because Section 85 BNS is non-compoundable, closing an FIR after mutual settlement requires a High Court quashing petition under Section 528 BNSS.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the new section for 498A IPC under BNS 2023?",
        answer:
          "Section 498A IPC has been replaced by Sections 85 and 86 of the Bharatiya Nyaya Sanhita (BNS), 2023, effective 1 July 2024. Section 85 states the punishment (up to 3 years and fine), and Section 86 defines 'cruelty'.",
      },
      {
        question: "Can a woman claim residence rights in a house owned by her in-laws?",
        answer:
          "Yes. Under Section 17 of the DV Act and Satish Chander Ahuja v. Sneha Ahuja (2020), a woman has a right to reside in the shared household where she lived in a domestic relationship, subject to court orders.",
      },
      {
        question: "Does a Section 85 BNS (498A) FIR lead to immediate arrest?",
        answer:
          "No. Under Arnesh Kumar guidelines and Section 35(3) BNSS, police cannot make mechanical arrests and must serve a notice of appearance unless specific statutory reasons for arrest are recorded.",
      },
      {
        question: "Can a Section 85 BNS / 498A case be withdrawn after mutual settlement?",
        answer:
          "Because the offence is non-compoundable, the parties must jointly approach the High Court under Section 528 BNSS (formerly Section 482 CrPC) to quash the FIR based on their settlement.",
      },
    ],
    relatedSlugs: [
      "anticipatory-bail-india-bnss-482",
      "mutual-consent-divorce-india",
      "child-custody-maintenance-india",
    ],
  },
];
