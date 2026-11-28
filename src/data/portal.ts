export type BareActItem = {
  title: string;
  category: string;
  summary: string;
};

export type CourtJurisdiction = {
  name: string;
  subtitle: string;
};

export type PrecedentItem = {
  id: string;
  title: string;
  court: string;
  date: string;
  citation?: string;
  caseNumber: string;
  bench?: string;
  quoteBefore: string;
  highlight: string;
  quoteAfter: string;
  tags: string[];
  pages: number;
};

export type HandbookItem = {
  title: string;
  subtitle: string;
};

export type ProcedureGuideItem = {
  title: string;
  category: string;
  summary: string;
};

export const BARE_ACTS: BareActItem[] = [
  {
    title: "Constitution of India (1950)",
    category: "Central",
    summary:
      "Full authentic text, Articles 1 to 395, 12 Schedules & 106 Constitutional Amendments.",
  },
  {
    title: "Bharatiya Nyaya Sanhita, 2023 (BNS)",
    category: "Criminal Code",
    summary:
      "Replaced Indian Penal Code (IPC 1860). Sections 1 to 358 with concordant comparative table.",
  },
  {
    title: "Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)",
    category: "Procedure",
    summary:
      "Replaced CrPC 1973. Bail rules, electronic trial procedures, Sections 1 to 531.",
  },
  {
    title: "Bharatiya Sakshya Adhiniyam, 2023 (BSA)",
    category: "Evidence",
    summary:
      "Replaced Indian Evidence Act, 1872. Electronic & digital records admissibility, Sec. 1–170.",
  },
  {
    title: "Code of Civil Procedure, 1908 (CPC)",
    category: "Civil",
    summary:
      "Suits, summons, interlocutory injunctions (Order 39), appeals, execution of decrees.",
  },
  {
    title: "Indian Contract Act, 1872",
    category: "Commercial",
    summary:
      "Offer, acceptance, voidable pacts, contingent contracts, indemnity & breach damages.",
  },
  {
    title: "Hindu Marriage Act, 1955",
    category: "Family Law",
    summary:
      "Restitution of conjugal rights, judicial separation, Section 13B mutual consent divorce.",
  },
  {
    title: "Consumer Protection Act, 2019",
    category: "Consumer",
    summary:
      "E-Commerce liability, pecuniary jurisdiction, District, State & National Commissions (NCDRC).",
  },
  {
    title: "Negotiable Instruments Act, 1881",
    category: "Banking",
    summary:
      "Section 138 dishonour of cheques, 15-day statutory demand notice, interim compensation.",
  },
  {
    title: "Transfer of Property Act, 1882",
    category: "Property",
    summary:
      "Sale, equitable mortgage, lease, gift deeds, Section 53A doctrine of part performance.",
  },
];

export const COURT_JURISDICTIONS: CourtJurisdiction[] = [
  { name: "Supreme Court", subtitle: "1950 – 2026" },
  { name: "Bombay HC", subtitle: "Principal & Benches" },
  { name: "Delhi HC", subtitle: "New Delhi" },
  { name: "Madras HC", subtitle: "Chennai & Madurai" },
  { name: "Allahabad HC", subtitle: "Prayagraj & Lucknow" },
  { name: "Karnataka HC", subtitle: "Bengaluru, Dharwad" },
  { name: "Gujarat HC", subtitle: "Ahmedabad" },
  { name: "Calcutta HC", subtitle: "Kolkata & Jalpaiguri" },
  { name: "Punjab & Haryana", subtitle: "Chandigarh" },
  { name: "Telangana HC", subtitle: "Hyderabad" },
];

export const SPECIALIST_TRIBUNALS = [
  "NCLAT",
  "National Green Tribunal (NGT)",
  "CAT (Central Administrative)",
  "ITAT (Tax)",
  "DRAT (Debt Recovery)",
  "TDSAT",
] as const;

export const RECENT_PRECEDENTS: PrecedentItem[] = [
  {
    id: "anand-rao",
    title: "State of Maharashtra v. Anand Rao & Ors.",
    court: "Supreme Court of India",
    date: "14 February 2026",
    citation: "Citation: 2026 INSC 142",
    caseNumber: "Criminal Appeal No. 892 of 2024",
    bench: "Bench: J. Sanjiv Khanna, J. Sanjay Kumar",
    quoteBefore: "Held that statutory default bail under ",
    highlight:
      "Section 187 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)",
    quoteAfter:
      " is an indefeasible fundamental right under Article 21 where investigation remains incomplete and charge-sheet is not submitted within the statutory limit of 60 or 90 days. The Magistrate is duty-bound to inform the accused of this right irrespective of formal plea.",
    tags: [
      "BNSS Sec. 187",
      "Article 21 Constitution",
      "Default Bail",
      "Investigating Officer Delay",
    ],
    pages: 28,
  },
  {
    id: "apex-infra",
    title: "M/s Apex Infrastructure Ltd. v. Union of India & Anr.",
    court: "Delhi High Court (Commercial Division)",
    date: "11 February 2026",
    citation: "Neutral Citation: 2026:DHC:1108",
    caseNumber: "O.M.P. (COMM) 45/2025",
    quoteBefore: "Section 34 of the ",
    highlight: "Arbitration and Conciliation Act, 1996",
    quoteAfter:
      " does not permit the court to re-appreciate factual determinations or substitute its view for that of the Arbitral Tribunal merely because an alternative plausible interpretation exists. Interference is confined strictly to patent illegality apparent on the face of the record or contravention of fundamental policy of Indian law.",
    tags: ["Arbitration Act Sec. 34", "Patent Illegality", "Commercial Court"],
    pages: 19,
  },
  {
    id: "sunita-devi",
    title: "Sunita Devi v. Rajesh Kumar Sharma",
    court: "High Court of Judicature at Bombay",
    date: "08 February 2026",
    caseNumber: "First Appeal No. 312 of 2023",
    bench: "Bench: J. Revati Mohite Dere",
    quoteBefore: "In mutual consent divorce under ",
    highlight: "Section 13B of the Hindu Marriage Act, 1955",
    quoteAfter:
      ", the statutory six-month cooling-off period under subsection (2) is directory, not mandatory. Where parties have lived separately for over four years, settled maintenance and child custody covenants, further delay causes unnecessary agony and statutory period can be waived.",
    tags: [
      "Hindu Marriage Act 13B",
      "Cooling-Off Period Waiver",
      "Family Court",
    ],
    pages: 12,
  },
];

export const TOPICAL_INDICES = [
  "Divorce & Maintenance (HMA 13B)",
  "Ancestral Property Partition Suits",
  "Mandatory FIR Registration (BNSS 173)",
  "Anticipatory Bail (BNSS 482)",
  "Cyber Financial Fraud & IT Act 66D",
  "Consumer Forum E-Daakhil Procedure",
  "Gratuity Payment & Labour Code",
  "Cheque Dishonour (NI Act 138 Notice)",
  "Protection of Women from DV Act 2005",
  "Drafting Eviction & Quit Notices",
  "RERA Delay Interest & Possession Relief",
  "Quashing of Charge-sheet & FIR",
  "RTI First Appeal Formats",
] as const;

export const POPULAR_QUERIES = [
  "Section 482 CrPC / BNSS 528 quashing principles",
  "Daughter's coparcenary right in ancestral property (Vineeta Sharma)",
  "15 days statutory notice format under Section 138 NI Act",
  "Pecuniary jurisdiction revised for District Consumer Commission 2024",
  "Zero FIR jurisdictional registration mandate by Supreme Court",
  "Order 39 Rule 1 and 2 CPC temporary injunction guidelines",
] as const;

export const PROCEDURAL_HANDBOOKS: HandbookItem[] = [
  {
    title: "Step-by-step procedure to report cyber fraud & freeze accounts",
    subtitle: "National Cyber Crime Reporting Portal (1930) Protocol",
  },
  {
    title: "Essential documents required for registered Gift Deed execution",
    subtitle: "Stamp duty, witness requirements, non-revocability",
  },
  {
    title: "Statutory ingredients of a 15-day Legal Notice before suit",
    subtitle: "Cause of action, dispatch proof, limitation period",
  },
  {
    title: "How to apply for certified copies from e-Courts Services",
    subtitle: "CNR tracking, copying agency fees, digital signatures",
  },
];

export const NALSA_ELIGIBILITY = [
  "Women and children",
  "Members of Scheduled Castes (SC) / Scheduled Tribes (ST)",
  "Victims of trafficking or begar",
  "Persons in custody or under trial",
  "Low-income individuals (annual income limits set by State)",
] as const;

export const PROCEDURE_GUIDES: ProcedureGuideItem[] = [
  {
    title: "Procedure for Police Complaint, FIR & Remand (BNSS 2023)",
    category: "Criminal",
    summary:
      "Detailed guidance on difference between zero FIR and ordinary FIR, non-cognizable reports (NCR), guidelines under Lalita Kumari, and magistrate remedy under Section 175(3) BNSS when police refuse registration.",
  },
  {
    title: "Filing Complaint before District Consumer Commission (E-Daakhil)",
    category: "Consumer",
    summary:
      "Step-by-step portal instructions for consumer redressal up to Rs. 50 Lakhs in district commissions. Documents required, calculation of court fees, notice issuing to defective manufacturers and compensation metrics.",
  },
  {
    title: "Drafting & Serving Statutory Demand Notice for Cheque Bounce",
    category: "Banking",
    summary:
      "Strict timelines under Section 138 of Negotiable Instruments Act: 30 days memo timeline, mandatory 15-day payment window, complaint drafting within 30 days before Judicial Magistrate First Class.",
  },
  {
    title: "Mutual Consent Divorce Roadmap under Section 13B (HMA 1955)",
    category: "Family Law",
    summary:
      "First motion filing, required affidavits, joint statement recording, cooling-off period waiver requirements under Amardeep Singh precedent, permanent alimony deed clauses, and final second motion decree.",
  },
];

export const ADVOCATE_CITIES_SELECT = [
  { value: "mumbai", label: "Mumbai (High Court / City Civil & Sessions)" },
  { value: "delhi", label: "Delhi (Tis Hazari, Saket, Patiala House)" },
  { value: "bengaluru", label: "Bengaluru (City Civil & Sessions Court)" },
  { value: "pune", label: "Pune (Shivajinagar District Court)" },
  { value: "hyderabad", label: "Hyderabad (Telangana HC & City Courts)" },
  { value: "chennai", label: "Chennai (Madras HC & George Town)" },
  { value: "kolkata", label: "Kolkata (Calcutta HC & Bankshall)" },
  { value: "ahmedabad", label: "Ahmedabad (Gujarat HC & Mirzapur)" },
  { value: "chandigarh", label: "Chandigarh (District Courts Sector 43)" },
  { value: "jaipur", label: "Jaipur (Rajasthan HC & District)" },
  { value: "lucknow", label: "Lucknow (High Court Bench & Session)" },
] as const;

export const ADVOCATE_PRACTICE_AREAS = [
  { value: "criminal", label: "Criminal Defense, Bail & BNSS" },
  { value: "civil", label: "Civil Litigation & Land Disputes" },
  { value: "matrimonial", label: "Matrimonial, Divorce & Child Custody" },
  { value: "cheque", label: "Cheque Bounce (Sec 138 NI Act)" },
  { value: "consumer", label: "Consumer Court & E-Daakhil" },
  { value: "corporate", label: "Corporate, NCLT & Insolvency (IBC)" },
  { value: "rera", label: "RERA & Real Estate Disputes" },
  { value: "writ", label: "Constitutional Writs & PILs" },
  { value: "cyber", label: "Cyber Crime & Digital Frauds" },
] as const;

export const DIRECTORY_CITIES = [
  "Mumbai",
  "New Delhi",
  "Bengaluru",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Chandigarh",
  "Jaipur",
  "Lucknow",
  "Patna",
  "Nagpur",
  "Kochi",
  "Indore",
  "Cuttack",
  "Guwahati",
  "Ranchi",
  "Bhopal",
  "Dehradun",
  "Shimla",
  "Visakhapatnam",
] as const;
