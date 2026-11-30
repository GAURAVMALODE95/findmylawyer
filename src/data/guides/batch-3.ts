import type { LegalGuide } from "@/data/guides/types";

export const GUIDES_BATCH_3: LegalGuide[] = [
  {
    slug: "delimitation-bill-india-2026-constitution-amendment",
    title:
      "Delimitation Bill 2026 & Constitution (132nd Amendment) Bill: Seats, Freeze Till 2051 & Legal Status",
    shortTitle: "Delimitation Bill 2026",
    metaTitle:
      "Delimitation Bill 2026 & 132nd Constitutional Amendment Explained (India)",
    metaDescription:
      "Plain-language legal guide to India's Constitution (132nd Amendment) Bill, 2026 and Delimitation (Second) Bill, 2026: uniform 50% seat increase, 1971 census proportion, 2051 freeze, and Article 368 passage rules.",
    category: "Constitutional Law",
    primaryStatutes: [
      "Articles 81, 82 & 170, Constitution of India",
      "Constitution (84th Amendment) Act, 2001",
      "Constitution (132nd Amendment) Bill, 2026 & Delimitation (Second) Bill, 2026 (Proposed)",
    ],
    lastUpdated: "2026-11-30",
    readingMinutes: 8,
    directAnswer:
      "As of November 30, 2026, the Constitution (132nd Amendment) Bill, 2026 and the Delimitation (Second) Bill, 2026 have been cleared by the Union Cabinet and listed in the Lok Sabha special session, replacing the earlier April 2026 bills—they are not yet enacted law. Unlike purely population-based redistribution, the November 2026 bills propose a uniform 50% increase in Lok Sabha and State Assembly seats across every State and Union Territory, preserving the existing 1971-census inter-state seat share and extending the freeze until 2051.",
    statuteMappings: [
      {
        subject: "Composition & Seat Allocation of Lok Sabha",
        currentProvision: "Article 81, Constitution of India",
        note: "Currently caps Lok Sabha seats at 550 (530 States + 20 UTs) and requires seat-to-population ratios across states to be uniform as far as practicable.",
      },
      {
        subject: "Readjustment After Each Census (Delimitation)",
        currentProvision: "Article 82, Constitution of India",
        note: "Mandates readjustment of Lok Sabha seats and territorial constituencies after every census; currently frozen by the 84th Amendment until the first census published after 2026.",
      },
      {
        subject: "State Legislative Assembly Composition",
        currentProvision: "Article 170, Constitution of India",
        note: "Governs Assembly seat ceilings (currently 60 to 500, with exceptions) and intra-state constituency boundaries; amended alongside Article 82 for the 50% uniform increase.",
      },
      {
        subject: "2026 Delimitation Freeze (Existing Law)",
        currentProvision: "Constitution (84th Amendment) Act, 2001",
        formerProvision: "Constitution (42nd Amendment) Act, 1976",
        note: "Extended the freeze on state-wise seat allocation based on the 1971 Census until the first census taken after 2026.",
      },
      {
        subject: "Amendment Procedure & State Ratification",
        currentProvision: "Article 368(2), Constitution of India",
        note: "Requires a special majority in both Houses of Parliament and, where federal representation in Parliament is affected, ratification by at least half of the State Legislatures.",
      },
    ],
    keyTimelines: [
      {
        stage: "April 16–17, 2026 (131st Amendment Bill)",
        limit: "Did not secure special majority",
        detail:
          "The earlier Constitution (131st Amendment) Bill, 2026 failed to clear Article 368(2) special majority in Lok Sabha; the accompanying Delimitation Bill was later moved for withdrawal.",
      },
      {
        stage: "November 30, 2026 (Special Session)",
        limit: "Introduced / Listed in Lok Sabha",
        detail:
          "The revised Constitution (132nd Amendment) Bill, 2026 and Delimitation (Second) Bill, 2026 are listed for parliamentary consideration following Cabinet approval.",
      },
      {
        stage: "Proposed New Seat-Share Freeze",
        limit: "25 years (until 2051)",
        detail:
          "The November 2026 framework proposes locking the 1971-based inter-state relative seat ratio for another 25 years after applying the uniform 50% increase.",
      },
      {
        stage: "Ongoing Census Exercise",
        limit: "Expected completion in 2027",
        detail:
          "The decennial census began on April 1, 2026 and is expected to conclude in 2027; intra-state boundaries are redrawn using updated census data once a Delimitation Commission is constituted.",
      },
    ],
    steps: [
      {
        title: "Withdrawal of the earlier April 2026 Bills",
        description:
          "Before moving the revised legislation, the Government withdraws the pending April 2026 Delimitation Bill and Union Territories Laws (Amendment) Bill following the failure of the 131st Amendment Bill to secure a special majority.",
      },
      {
        title: "Passage of the Constitution (132nd Amendment) Bill under Article 368",
        description:
          "Both the Lok Sabha and Rajya Sabha must pass the Constitution Amendment Bill by a majority of total membership of each House and by at least two-thirds of members present and voting.",
      },
      {
        title: "Ratification by State Legislatures (where federal provisions are touched)",
        description:
          "Because changes to representation of States in Parliament affect the federal structure covered by the proviso to Article 368(2), ratification by resolutions of not less than one-half of the State Legislatures is required before Presidential assent.",
      },
      {
        title: "Enactment of the Delimitation (Second) Bill, 2026",
        description:
          "Once the constitutional amendment takes effect, Parliament enacts the ordinary Delimitation statute creating an independent Delimitation Commission.",
      },
      {
        title: "Delimitation Commission Redraws Constituencies & Public Hearings",
        description:
          "The Commission increases seats by 50% uniformly per State/UT, redraws internal constituency boundaries to equalise population within each State, invites public objections, and notifies final orders (which are immune from court challenge under Article 329(a)).",
      },
    ],
    documents: [
      "Text and Statement of Objects and Reasons of the Constitution (132nd Amendment) Bill, 2026",
      "Text of the Delimitation (Second) Bill, 2026 and Withdrawal Statement for the April 2026 Bill",
      "Articles 81, 82, 170, 329(a), 330, 332, 334A, and 368 of the Constitution of India",
      "Constitution (84th Amendment) Act, 2001 and Constitution (106th Amendment) Act, 2023 (Women's Reservation)",
      "Census of India published population tables and Delimitation Commission draft proposals (when notified)",
    ],
    landmarkCases: [
      {
        name: "Meghraj Kothari v. Delimitation Commission",
        citation: "AIR 1967 SC 669",
        principle:
          "Supreme Court upheld Article 329(a), holding that once a Delimitation Commission order is published in the Official Gazette, it has the force of law and cannot be called in question in any court.",
      },
      {
        name: "R.C. Poudyal v. Union of India",
        citation: "(1994) Supp (1) SCC 324",
        principle:
          "Clarified that while democratic representation generally follows population parity, constitutional provisions may accommodate historical and federal balances rather than rigid mathematical equality.",
      },
      {
        name: "Kishorchandra Chhanganlal Rathod v. Union of India",
        citation: "2024 INSC 551",
        principle:
          "Supreme Court clarified that while Article 329(a) bars routine judicial interference with delimitation orders, constitutional courts retain narrow jurisdiction if an order is manifestly arbitrary or violates constitutional fundamentals.",
      },
    ],
    sections: [
      {
        id: "132nd-vs-131st-bill",
        heading: "How the November 2026 (132nd) Bill Differs from the April 2026 (131st) Bill",
        paragraphs: [
          "The Constitution (131st Amendment) Bill introduced on April 16, 2026 proposed raising the Lok Sabha ceiling from 550 to 850 and letting Parliament choose which census benchmark to use for redistributing seats. Southern and other population-stabilised states raised strong federal objections that a purely population-based redistribution would reduce their relative political voice while rewarding higher population growth.",
          "After the 131st Amendment Bill fell short of the Article 368(2) special majority in April 2026, the Government drafted the Constitution (132nd Amendment) Bill, 2026 and the Delimitation (Second) Bill, 2026. Instead of redistributing seats between states by current population, the revised design applies a flat 50% seat increase to every State and Union Territory—expanding both Lok Sabha and State Assembly representation while leaving each state's percentage share untouched until 2051.",
        ],
        bullets: [
          "April 2026 Bill (131st): Proposed an 850-seat Lok Sabha ceiling with Parliament deciding the census benchmark—creating risk of inter-state seat share shifts.",
          "November 2026 Bill (132nd): Mandates a uniform 50% increase in Lok Sabha and Assembly seats for every State and UT, preserving the 1971-census inter-state share.",
          "Freeze extension: Extends the inter-state seat-allocation freeze for 25 years until 2051.",
        ],
      },
      {
        id: "womens-reservation-link",
        heading: "Connection to Women's Reservation (Article 334A) & SC/ST Seats",
        paragraphs: [
          "Under the Constitution (106th Amendment) Act, 2023 (Nari Shakti Vandan Adhiniyam), one-third reservation for women in the Lok Sabha and State Assemblies under Article 334A comes into effect only after a delimitation exercise is undertaken following publication of the first census taken after the Act's commencement.",
          "Completing a constitutionally valid delimitation exercise therefore also determines the timeline for implementing 33% women's reservation, alongside recalibrating Scheduled Caste and Scheduled Tribe reserved constituencies under Articles 330 and 332 within each state.",
        ],
      },
      {
        id: "intra-state-vs-inter-state",
        heading: "Inter-State Allocation vs. Intra-State Boundary Redrawing",
        paragraphs: [
          "Delimitation involves two distinct exercises. The first is inter-state allocation—deciding how many Lok Sabha seats each State gets. Under the proposed 132nd Amendment, every State's tally increases uniformly by 50%, so no State loses its relative share.",
          "The second is intra-state delimitation—redrawing constituency maps within each State so that urban and rural constituencies have roughly equal populations. Because rapid urbanisation has made metro constituencies far more populous than rural ones, intra-state redrawing will still reshape local Lok Sabha and Assembly boundaries.",
        ],
      },
    ],
    faqs: [
      {
        question: "Has the Delimitation Bill 2026 already become law in India?",
        answer:
          "No. As of November 30, 2026, the Constitution (132nd Amendment) Bill, 2026 and the Delimitation (Second) Bill, 2026 are proposed bills listed before Parliament. To become law, the constitutional amendment must pass both Houses by a special majority under Article 368(2), obtain required State ratification, and receive Presidential assent.",
      },
      {
        question: "Will Southern States lose Lok Sabha seats under the November 2026 Delimitation Bill?",
        answer:
          "Under the revised November 2026 proposal, no State loses seats or relative share. Every State and Union Territory receives a uniform 50% increase in Lok Sabha and Assembly seats, retaining the 1971-census proportional share across States and freezing it until 2051.",
      },
      {
        question: "Why was delimitation frozen until 2026 in the first place?",
        answer:
          "The 42nd Amendment (1976) and later the 84th Amendment (2001) froze state-wise Lok Sabha seat shares at the 1971 Census level so that states successfully implementing family planning and population stabilisation programmes would not be penalised with fewer parliamentary seats.",
      },
      {
        question: "Can citizens challenge a final Delimitation Commission map in court?",
        answer:
          "Article 329(a) of the Constitution bars courts from questioning the validity of any law relating to delimitation or allotment of seats once notified. Citizens should participate during the Delimitation Commission's public objection and hearing stage before final publication; judicial review is only possible in rare cases of manifest constitutional illegality.",
      },
    ],
    relatedSlugs: [
      "right-of-private-defence-self-defense-india-bns",
      "call-recording-social-media-privacy-laws-india",
      "is-burning-indian-currency-illegal-law",
    ],
  },
  {
    slug: "recover-money-from-friend-india",
    title:
      "How to Recover Money Lent to a Friend or Borrower in India (Civil Suit, Legal Notice & BNS)",
    shortTitle: "Recover Money from a Friend",
    metaTitle:
      "How to Get Your Money Back from a Friend in India: Legal Notice, Civil Suit & BNS Rules",
    metaDescription:
      "Practical Indian legal guide on recovering personal loans from friends or borrowers: UPI/WhatsApp proof under Section 63 BSA, 3-year limitation, Order 37 CPC summary suit, Section 138 NI Act, and when BNS 318 cheating applies.",
    category: "Civil & Recovery",
    primaryStatutes: [
      "Order 37 & Section 9, Code of Civil Procedure, 1908",
      "Articles 19–21 & Sections 18–19, Limitation Act, 1963",
      "Section 63, Bharatiya Sakshya Adhiniyam (BSA), 2023",
      "Sections 316 & 318, Bharatiya Nyaya Sanhita (BNS), 2023",
    ],
    lastUpdated: "2026-11-30",
    readingMinutes: 8,
    directAnswer:
      "To recover money lent to a friend or personal borrower in India, start by preserving bank/UPI transfer records and WhatsApp or email acknowledgments, then send a formal advocate's Legal Notice giving 15 days to repay. If they still default, file a Civil Money Recovery Suit (or a fast-track Order 37 CPC Summary Suit if you have a written agreement, promissory note, or cheque) within 3 years. Simple inability to repay a friendly loan is a civil dispute—police complaints for cheating (Section 318 BNS) or criminal breach of trust (Section 316 BNS) only succeed if fraudulent intent existed at the time of borrowing.",
    statuteMappings: [
      {
        subject: "Limitation Period for Money Lent",
        currentProvision: "Articles 19, 20 & 21, Limitation Act, 1963",
        note: "3 years from the date the loan was made (or cheque encashed); resets if the borrower signs a written acknowledgment (Sec. 18) or makes a documented part-payment (Sec. 19) before expiry.",
      },
      {
        subject: "Fast-Track Summary Recovery Suit",
        currentProvision: "Order 37, Code of Civil Procedure, 1908",
        note: "Available where the debt is a fixed sum backed by a written contract, promissory note, hundi, or cheque; borrower has no automatic right to defend without court leave.",
      },
      {
        subject: "Ordinary Civil Recovery Suit",
        currentProvision: "Section 9 & Order 7, CPC, 1908",
        note: "Used for oral/informal friendly loans proved via bank transfers, UPI logs, and chat admissions where no formal written loan contract exists.",
      },
      {
        subject: "Admissibility of UPI, SMS & WhatsApp Evidence",
        currentProvision: "Section 63, Bharatiya Sakshya Adhiniyam, 2023",
        formerProvision: "Section 65B, Indian Evidence Act, 1872",
        note: "Electronic messages and digital payment statements must be accompanied by a Section 63(4) certificate (with device and hash particulars) to be admissible.",
      },
      {
        subject: "Cheating & Dishonest Inducement",
        currentProvision: "Section 318(4), BNS, 2023",
        formerProvision: "Section 420, IPC, 1860",
        note: "Applies only when the borrower deceived you with dishonest intention from the very inception (e.g., fake documents or fictitious business), not for ordinary loan defaults.",
      },
      {
        subject: "Criminal Breach of Trust",
        currentProvision: "Section 316, BNS, 2023",
        formerProvision: "Sections 405 & 406, IPC, 1860",
        note: "Requires entrustment of property/money for a specific purpose and dishonest misappropriation—generally does not cover an unsecured personal loan where ownership passed to the borrower.",
      },
    ],
    keyTimelines: [
      {
        stage: "Legal Notice Cure Period",
        limit: "15 to 30 days",
        detail:
          "Standard demand period given in an advocate's legal notice before initiating court proceedings (15 days is statutory if a cheque bounced under Section 138 NI Act).",
      },
      {
        stage: "Limitation to File Civil Recovery Suit",
        limit: "3 years",
        detail:
          "Calculated from the date of transfer (Article 19/20) or agreed repayment date; barred after 3 years unless extended by written acknowledgment under Section 18.",
      },
      {
        stage: "Defendant Appearance in Order 37 Summary Suit",
        limit: "10 days from summons",
        detail:
          "Under Order 37 Rule 3 CPC, the borrower must enter appearance within 10 days and apply for leave to defend within 10 days of summons for judgment.",
      },
    ],
    steps: [
      {
        title: "Consolidate proof of transfer and loan nature",
        description:
          "Download bank/UPI statements showing the exact transfer to the borrower's account, and preserve WhatsApp chats, emails, or call recordings where the borrower requested a loan or promised repayment (proving it was not a gift).",
      },
      {
        title: "Seek a clear written acknowledgment if nearing 3 years",
        description:
          "Before the 3-year limitation expires, polite written messages where the borrower admits the balance and proposes a repayment date can strengthen your claim and, if signed/authenticated under Section 18 of the Limitation Act, restart limitation.",
      },
      {
        title: "Send a formal Advocate's Legal Notice",
        description:
          "Have an advocate send a detailed notice via Registered Post AD and email/WhatsApp stating the transfer dates, exact amount, interest (if agreed), and a 15-day deadline. Many personal loan disputes settle at this stage.",
      },
      {
        title: "Choose the right court remedy",
        description:
          "If the borrower issued a cheque that bounced, file a criminal complaint under Section 138 NI Act within the strict statutory window. If you have a written loan agreement or promissory note, file an Order 37 CPC Summary Suit; for purely oral loans backed by UPI/chats, file an ordinary civil recovery suit.",
      },
      {
        title: "Execute the decree if the borrower still refuses to pay",
        description:
          "Once the civil court passes a money decree, file an Execution Petition under Order 21 CPC to attach the debtor's bank accounts, salary (subject to Section 60 CPC limits), or movable/immovable assets.",
      },
    ],
    documents: [
      "Bank account statements or UPI/NEFT/IMPS transaction receipts showing transfer to the borrower",
      "Loan agreement, promissory note, IOU, or signed acknowledgment (if executed)",
      "Exported WhatsApp chats, SMS, and emails proving repayment promises, plus a Section 63 BSA certificate",
      "Copy of legal notice sent with Registered Post AD / speed post tracking receipt",
      "Dishonoured cheque and original bank return memo (if applicable under Section 138 NI Act)",
    ],
    landmarkCases: [
      {
        name: "Hridaya Ranjan Prasad Verma v. State of Bihar",
        citation: "(2000) 4 SCC 168",
        principle:
          "Supreme Court drew the foundational boundary between civil breach of contract and criminal cheating: dishonest intention must exist at the very inception of the transaction, not arise later due to inability to pay.",
      },
      {
        name: "Dalip Kaur v. Jagnar Singh",
        citation: "(2009) 14 SCC 696",
        principle:
          "Held that non-refund of an advance or default in repayment of borrowed money is purely a civil dispute; attempting to convert loan recovery into a criminal FIR for cheating or breach of trust is an abuse of process.",
      },
      {
        name: "Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal",
        citation: "(2020) 7 SCC 1",
        principle:
          "Confirmed that electronic records produced as secondary evidence (such as printed bank logs or chat screenshots) require a mandatory statutory certificate (now Section 63 BSA, 2023) to be admissible.",
      },
    ],
    sections: [
      {
        id: "cash-vs-bank-loan",
        heading: "Can You Recover Money Lent Without a Written Agreement?",
        paragraphs: [
          "Yes, provided you can prove two facts before a civil court: (1) the money actually moved from you to the borrower, and (2) it was transferred as a repayable loan rather than a gift or past dues. Bank transfers, NEFT, or UPI records establish payment cleanly, while WhatsApp chats or emails acknowledging the debt establish the obligation to repay.",
          "Pure cash loans with no receipt, witness, or written chat acknowledgment are the hardest to recover in court. Note also that under Section 269SS of the Income-tax Act, 1961, taking or accepting a cash loan of ₹20,000 or more attracts tax-law compliance issues, which defendants frequently raise to challenge undocumented cash claims.",
        ],
      },
      {
        id: "criminal-vs-civil",
        heading: "Why Police Usually Refuse FIRs for Unpaid Friendly Loans",
        paragraphs: [
          "Lenders often attempt to file a police complaint under Section 318 BNS (cheating) or Section 316 BNS (criminal breach of trust) to pressure a friend into paying. Supreme Court precedent consistently holds that criminal courts are not debt-collection agencies, and High Courts routinely quash such FIRs under Section 528 BNSS.",
          "A criminal complaint is legally maintainable only if you can show deception at inception (for instance, the borrower forged documents, impersonated someone, or induced you into a fake investment) or if you entrusted specific property/funds for safekeeping rather than as a loan.",
        ],
        bullets: [
          "Civil Recovery Suit / Order 37 Summary Suit: Primary and legally sound path for unpaid personal loans.",
          "Section 138 NI Act: Criminal-cum-compensatory remedy if the borrower gave a cheque that bounced for insufficient funds.",
          "Section 318 BNS (Cheating): Only if fraudulent inducement existed at the moment you parted with the money.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can WhatsApp chats and UPI screenshots be used as evidence in Indian courts?",
        answer:
          "Yes. Under Sections 61 to 63 of the Bharatiya Sakshya Adhiniyam (BSA), 2023, digital chats and UPI records are admissible electronic evidence, provided you preserve the original device and file a mandatory Section 63(4) certificate authenticating how the printout or copy was generated.",
      },
      {
        question: "What if I lent money to a friend more than 3 years ago?",
        answer:
          "Under Articles 19–21 of the Limitation Act, 1963, a civil recovery suit is generally time-barred after 3 years. However, if the borrower gave a written acknowledgment of the debt (Section 18) or made a verifiable part-payment (Section 19) before the 3 years expired, a fresh 3-year period runs from that date. A fresh written promise to pay a time-barred debt can also create a new enforceable obligation under Section 25(3) of the Indian Contract Act, 1872.",
      },
      {
        question: "Can I file a Summary Suit under Order 37 CPC for an informal friendly loan?",
        answer:
          "Only if you have a written loan contract, promissory note, hundi, cheque, or written acknowledgment fixing a liquidated sum. If the loan was purely oral (even with a UPI transfer), you must file an ordinary civil suit for recovery of money rather than an Order 37 summary suit.",
      },
      {
        question: "Is it illegal to post about a borrower's unpaid debt on social media to shame them?",
        answer:
          "Publicly shaming or harassing a borrower online, contacting their employer, or making threats can expose you to counter-proceedings for criminal defamation (Section 356 BNS), criminal intimidation (Section 351 BNS), or privacy claims. Always use formal legal notices and court channels.",
      },
    ],
    relatedSlugs: [
      "legal-notice-money-recovery-india",
      "cheque-bounce-section-138-ni-act",
      "call-recording-social-media-privacy-laws-india",
    ],
  },
  {
    slug: "right-of-private-defence-self-defense-india-bns",
    title:
      "Self-Defence Laws in India: Right of Private Defence Under Sections 34–44 BNS (IPC 96–106)",
    shortTitle: "Self-Defence Laws (BNS 34–44)",
    metaTitle:
      "Self-Defence Rules in India (Sections 34–44 BNS / 96–106 IPC): When Is Force Legal?",
    metaDescription:
      "Complete Indian legal guide to the Right of Private Defence under Sections 34–44 BNS, 2023 (formerly IPC 96–106): protecting body and property, lethal force thresholds, proportionality limits, and Supreme Court principles.",
    category: "Criminal Law",
    primaryStatutes: [
      "Sections 34 to 44, Bharatiya Nyaya Sanhita (BNS), 2023",
      "Formerly Sections 96 to 106, Indian Penal Code (IPC), 1860",
      "Section 108, Bharatiya Sakshya Adhiniyam (BSA), 2023 (Burden of Proving Exception)",
    ],
    lastUpdated: "2026-11-30",
    readingMinutes: 8,
    directAnswer:
      "Under Sections 34 to 44 of the Bharatiya Nyaya Sanhita (BNS), 2023 (replacing Sections 96 to 106 IPC), nothing is an offence if done in the lawful exercise of the right of private defence of your own or another person's body or property. Force must be strictly necessary and proportionate (Section 37), cannot be used when there is time to seek police help, and ends the moment the danger stops. Causing death is justified only in specific grave threats listed in Section 38 (body) and Section 41 (property).",
    statuteMappings: [
      {
        subject: "General Exception for Private Defence",
        currentProvision: "Section 34 BNS, 2023",
        formerProvision: "Section 96 IPC, 1860",
        note: "Declares that nothing is an offence which is done in the exercise of the right of private defence.",
      },
      {
        subject: "Scope: Defending Body & Property (Own or Another's)",
        currentProvision: "Section 35 BNS, 2023",
        formerProvision: "Section 97 IPC, 1860",
        note: "Allows defending yourself or any third person against offences affecting the body, and property against theft, robbery, mischief, or criminal trespass.",
      },
      {
        subject: "Statutory Restrictions & Proportionality Rule",
        currentProvision: "Section 37 BNS, 2023",
        formerProvision: "Section 99 IPC, 1860",
        note: "Bars self-defence against good-faith acts of public servants (absent fear of death/grievous hurt), where police recourse is available, or inflicting more harm than necessary.",
      },
      {
        subject: "When Defence of Body Extends to Causing Death",
        currentProvision: "Section 38 BNS, 2023",
        formerProvision: "Section 100 IPC, 1860",
        note: "Covers 7 grave assaults: apprehension of death, grievous hurt, rape, unnatural lust, kidnapping/abduction, wrongful confinement without public recourse, and acid attack.",
      },
      {
        subject: "When Defence of Property Extends to Causing Death",
        currentProvision: "Section 41 BNS, 2023",
        formerProvision: "Section 103 IPC, 1860",
        note: "Covers robbery, house-breaking at night, mischief by fire or explosive substance on a dwelling/storehouse (BNS added 'explosive substance'), and theft/trespass threatening death or grievous hurt.",
      },
      {
        subject: "Start & End of the Right (Body / Property)",
        currentProvision: "Sections 40 & 43 BNS, 2023",
        formerProvision: "Sections 102 & 105 IPC, 1860",
        note: "Commences as soon as reasonable apprehension of danger arises (no need to wait for the first blow) and ends immediately when danger ceases.",
      },
    ],
    keyTimelines: [
      {
        stage: "Commencement of Defence",
        limit: "Reasonable apprehension of threat",
        detail:
          "You do not have to wait to be struck first; the right begins the instant an attempt or threat creates a reasonable fear of danger (Section 40 BNS).",
      },
      {
        stage: "Cessation of Defence",
        limit: "The moment danger ends",
        detail:
          "Chasing or beating an attacker who has surrendered, dropped their weapon, or fled is retaliation—not self-defence—and constitutes an offence.",
      },
      {
        stage: "Property Defence Against Theft",
        limit: "Until retreat or recovery",
        detail:
          "Under Section 43(b) BNS, private defence against theft continues only until the offender retreats with the property, police help arrives, or the property is recovered.",
      },
    ],
    steps: [
      {
        title: "Assess whether immediate public-authority help is available",
        description:
          "Under Section 37(1)(c) BNS, if you have safe time to call the police or escape a threatened harm, you cannot take the law into your own hands.",
      },
      {
        title: "Use only the force reasonably necessary to neutralise the threat",
        description:
          "Section 37(2) BNS forbids inflicting more harm than necessary. Stop using force the instant the attacker is restrained or withdraws.",
      },
      {
        title: "Report the incident immediately to police and preserve evidence",
        description:
          "Dial 112 or report to the nearest police station promptly. Obtain a Medico-Legal Certificate (MLC) for any injuries sustained and preserve CCTV footage, witness contacts, or torn clothing.",
      },
      {
        title: "Record your self-defence account accurately",
        description:
          "Because private defence is a General Exception, the court evaluates the threat as perceived in the heat of the moment. Consistent early medical and police records prevent allegations of an afterthought.",
      },
      {
        title: "Plead and establish the exception if a cross-FIR is filed",
        description:
          "Under Section 108 BSA, 2023 (formerly Section 105 Evidence Act), the accused need only prove private defence on a preponderance of probabilities—not beyond reasonable doubt—and may rely even on prosecution evidence.",
      },
    ],
    documents: [
      "Immediate police complaint / General Diary (GD) entry or 112 call log",
      "Medico-Legal Certificate (MLC) and hospital treatment papers documenting injuries on the defender",
      "CCTV footage, mobile video, or photographs of the scene, weapon, or forced entry",
      "Statements and contact details of independent eyewitnesses",
      "Copy of any cross-FIR and bail/anticipatory bail records (if counter-case is lodged)",
    ],
    landmarkCases: [
      {
        name: "Darshan Singh v. State of Punjab",
        citation: "(2010) 2 SCC 333",
        principle:
          "Supreme Court laid down 10 authoritative guidelines on private defence: it is a preventive right (not punitive), a person facing imminent danger need not weigh force in 'golden scales', and reasonable apprehension suffices without waiting for an actual injury.",
      },
      {
        name: "James Martin v. State of Kerala",
        citation: "(2004) 2 SCC 203",
        principle:
          "Held that a citizen need not behave like a coward when attacked by an unlawful mob and that proportionality is judged realistically in the heat of the moment, not with detached hindsight.",
      },
      {
        name: "Yogendra Morarji v. State of Gujarat",
        citation: "(1980) 2 SCC 218",
        principle:
          "Clarified that an aggressor cannot claim private defence and that exceeding the necessary level of force removes complete immunity (though it may reduce murder to culpable homicide not amounting to murder under Exception 2 to Section 101 BNS).",
      },
    ],
    sections: [
      {
        id: "lethal-force-body-property",
        heading: "When Does Self-Defence Justify Causing Death?",
        paragraphs: [
          "Indian law strictly limits lethal force to grave, listed threats. Under Section 38 BNS (formerly Section 100 IPC), defending your own or another person's body can extend to causing death only against seven categories of assault: reasonable apprehension of death, reasonable apprehension of grievous hurt, assault intending rape, assault intending unnatural lust, kidnapping or abduction, wrongful confinement where public help cannot be reached, or an acid attack / attempt causing fear of grievous hurt.",
          "For property, Section 41 BNS (formerly Section 103 IPC) permits lethal force only against four offences: robbery, house-breaking between sunset and sunrise, mischief by fire or explosive substance on a human dwelling or place for custody of property, or theft/mischief/house-trespass under circumstances creating reasonable fear of death or grievous hurt.",
        ],
      },
      {
        id: "no-golden-scales",
        heading: "Proportionality vs. Retaliation: What Courts Look At",
        paragraphs: [
          "Courts recognise that a person under sudden violent attack cannot measure the exact blow in 'golden scales'. However, the right is purely defensive and never retributive. If an unarmed trespasser is shot while running away, or if a defender continues beating an incapacitated assailant, private defence fails.",
          "Even where a defender honestly had a right of private defence but exceeded it in good faith without premeditation, Exception 2 to Section 101 BNS (formerly Exception 2 to Section 300 IPC) reduces the charge from murder to culpable homicide not amounting to murder.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I have to wait for an attacker to hit me first before defending myself?",
        answer:
          "No. Under Section 40 BNS (formerly Section 102 IPC), the right of private defence begins the moment an attempt or threat creates a reasonable apprehension of danger to the body—you do not have to wait to suffer the first blow.",
      },
      {
        question: "Can I use self-defence to protect a stranger or family member?",
        answer:
          "Yes. Section 35 BNS expressly grants the right to defend both your own body and property and the body or property of any other person against listed offences.",
      },
      {
        question: "Is carrying pepper spray legal for self-defence in India?",
        answer:
          "Non-lethal personal defensive sprays (such as ordinary oleoresin capsicum pepper spray) are not classified as prohibited arms under the Arms Act, 1959, so carrying one for personal safety is generally lawful—though using it unlawfully without an actual threat constitutes assault/hurt, and airlines/metros restrict it on security grounds.",
      },
      {
        question: "Can I claim self-defence against a police officer arresting me?",
        answer:
          "Generally no. Under Section 37(1)(a) BNS, there is no right of private defence against a public servant acting in good faith under colour of office unless the act reasonably causes apprehension of death or grievous hurt.",
      },
    ],
    relatedSlugs: [
      "anticipatory-bail-india-bnss-482",
      "domestic-violence-498a-bns-85-india",
      "sleeping-in-parked-car-drunk-legal-india",
    ],
  },
  {
    slug: "call-recording-social-media-privacy-laws-india",
    title:
      "Call Recording & Social Media Monitoring Laws in India: Consent, Privacy & Court Admissibility",
    shortTitle: "Call Recording & Privacy Laws",
    metaTitle:
      "Is Recording a Phone Call Without Consent Legal in India? Privacy & BSA 2023 Rules",
    metaDescription:
      "Indian law on recording phone calls without consent, secret spousal recordings (Vibhor Garg v. Neha, 2025), illegal phone tapping under the Telecommunications Act 2023, BSA Section 63 certificates, and social media monitoring.",
    category: "Everyday Law",
    primaryStatutes: [
      "Sections 61–63, Bharatiya Sakshya Adhiniyam (BSA), 2023",
      "Telecommunications Act, 2023 (replacing Indian Telegraph Act, 1885)",
      "Sections 66, 66C, 66E, 69 & 72, Information Technology Act, 2000",
      "Section 78, BNS, 2023 (Stalking / Cyber Monitoring, formerly Sec. 354D IPC)",
    ],
    lastUpdated: "2026-11-30",
    readingMinutes: 8,
    directAnswer:
      "India has no blanket 'two-party consent' statute prohibiting a participant on a phone call from recording their own conversation. However, recording or intercepting a call between two other people without lawful authority is a serious criminal offence (unauthorised interception) under the Telecommunications Act, 2023 and IT Act, 2000. In court, secretly recorded calls—including between spouses (Vibhor Garg v. Neha, 2025)—are generally admissible if relevant, voice-identified, untampered, and backed by a Section 63 BSA certificate, though misusing or publishing recordings can trigger privacy, defamation, or IT Act liability.",
    statuteMappings: [
      {
        subject: "Admissibility & Certification of Call Recordings",
        currentProvision: "Sections 61–63, BSA, 2023",
        formerProvision: "Sections 65A & 65B, Indian Evidence Act, 1872",
        note: "Digital audio files on phones or drives are admissible electronic records if accompanied by a Section 63(4) certificate with device details and hash values.",
      },
      {
        subject: "Unauthorised Interception / Phone Tapping",
        currentProvision: "Telecommunications Act, 2023 & Section 69 IT Act, 2000",
        formerProvision: "Sections 5(2) & 25, Indian Telegraph Act, 1885",
        note: "Only duly authorised government agencies under statutory safeguards may intercept calls; private wiretapping or spyware installation is illegal.",
      },
      {
        subject: "Spyware, Account Hacking & Unauthorised Access",
        currentProvision: "Sections 43 & 66, IT Act, 2000",
        note: "Installing spyware on someone's phone or secretly logging into their social media, email, or WhatsApp Web without permission is punishable with up to 3 years imprisonment and/or fine.",
      },
      {
        subject: "Online Monitoring & Cyber Stalking",
        currentProvision: "Section 78 BNS, 2023",
        formerProvision: "Section 354D IPC, 1860",
        note: "Repeatedly monitoring a woman's use of the internet, email, or electronic communication constitutes the criminal offence of stalking.",
      },
      {
        subject: "Fundamental Right to Privacy",
        currentProvision: "Article 21, Constitution of India",
        note: "Recognised as an intrinsic fundamental right in Justice K.S. Puttaswamy v. Union of India (2017); private misuse of intimate recordings can also attract Section 66E IT Act and civil damages.",
      },
    ],
    keyTimelines: [
      {
        stage: "Preservation of Original Device & File",
        limit: "Immediately upon recording",
        detail:
          "Do not edit, trim, or compress the recording; retain the original device and unmodified audio file with timestamps to defeat tampering objections.",
      },
      {
        stage: "Filing Section 63(4) BSA Certificate",
        limit: "At the stage of submitting evidence",
        detail:
          "The statutory electronic-evidence certificate must accompany the audio file and transcript when produced before the court.",
      },
      {
        stage: "Reporting Cyber Spyware / Account Intrusion",
        limit: "As soon as detected",
        detail:
          "File a complaint on cybercrime.gov.in (1930 helpline) and at the local cyber police station while preserving router/login logs and device screenshots.",
      },
    ],
    steps: [
      {
        title: "Distinguish participant recording from third-party tapping",
        description:
          "Recording a call in which you are personally speaking is not illegal interception. Placing a hidden recorder in someone else's room, installing spyware on their phone, or tapping a third party's line is unlawful.",
      },
      {
        title: "Preserve the raw audio file and original recording device",
        description:
          "Keep the original phone or recorder intact without editing the clip. Copy the file safely onto a read-only medium (CD/pen drive) and note the SHA-256 hash value if preparing for litigation.",
      },
      {
        title: "Prepare a verbatim transcript and Section 63(4) BSA certificate",
        description:
          "Courts expect a full word-for-word transcript (with certified English translation if in a regional language) plus a Section 63(4) BSA certificate naming the device, recording method, and absence of tampering.",
      },
      {
        title: "Avoid publishing private recordings online",
        description:
          "Even if a recording is admissible inside a courtroom, uploading it to social media or forwarding it to third parties can expose you to defamation (Section 356 BNS), breach of confidentiality, or Section 66E IT Act charges.",
      },
      {
        title: "Respect legal boundaries on social media monitoring",
        description:
          "Viewing publicly posted social media content is lawful, including by employers conducting background checks. However, bypassing passwords, using fake profiles to harass, tracking someone via stalkerware, or persistently monitoring a woman's online activity violates IT Act Section 66 and Section 78 BNS.",
      },
    ],
    documents: [
      "Original smartphone or digital voice recorder containing the unedited audio file",
      "Copy of audio file on a sealed CD/pen drive with file metadata and hash value",
      "Mandatory certificate under Section 63(4) of the Bharatiya Sakshya Adhiniyam (BSA), 2023",
      "Complete verbatim transcript (and certified translation if required)",
      "Call Detail Record (CDR) or telecom log corroborating call date, time, and phone numbers",
    ],
    landmarkCases: [
      {
        name: "R.M. Malkani v. State of Maharashtra",
        citation: "(1973) 1 SCC 471",
        principle:
          "Supreme Court held that a recorded phone conversation is admissible if (1) relevant, (2) the speaker's voice is identified, and (3) accuracy is proved by ruling out tampering—and a participant allowing recording does not violate telegraph law.",
      },
      {
        name: "Ram Singh v. Col. Ram Singh",
        citation: "1985 Supp SCC 611",
        principle:
          "Established the six-point strict admissibility checklist for audio recordings, including voice identification, proof of accuracy, sealing/safe custody, audibility, and ruling out erasure or editing.",
      },
      {
        name: "Vibhor Garg v. Neha",
        citation: "2025 INSC (Decided 14 July 2025)",
        principle:
          "Supreme Court held in matrimonial proceedings that secret call recordings between spouses are not automatically inadmissible merely for lack of consent or marital privacy objections, provided relevancy, voice identification, and authenticity are proved.",
      },
      {
        name: "Justice K.S. Puttaswamy (Retd.) v. Union of India",
        citation: "(2017) 10 SCC 1",
        principle:
          "9-Judge Constitution Bench affirmed the right to privacy as a fundamental right under Article 21, setting constitutional limits on arbitrary state surveillance and informing personal data protection law.",
      },
    ],
    sections: [
      {
        id: "one-party-vs-interception",
        heading: "One-Party Recording vs. Illegal Tapping: Where the Law Draws the Line",
        paragraphs: [
          "Many people assume recording any call without warning the other caller is a crime in India. That is inaccurate: India does not have an all-party consent law like California. If you are a direct participant on a call, recording it on your own device is generally not a criminal offence by itself.",
          "What is strictly illegal is third-party interception—recording calls you are not part of by tapping lines, cloning SIMs, or installing spyware on a spouse's or employee's phone. Such conduct violates the Telecommunications Act, 2023 and Sections 43 and 66 of the IT Act, 2000.",
        ],
      },
      {
        id: "social-media-monitoring",
        heading: "Is Monitoring Someone's Social Media Legal in India?",
        paragraphs: [
          "Looking at public posts on Instagram, LinkedIn, X, or Facebook is not illegal. Employers routinely check public profiles, and litigants frequently rely on public posts (with a Section 63 BSA certificate) to prove lifestyle or income in maintenance cases.",
          "Monitoring crosses into criminal illegality when it involves unauthorised login into private accounts (Section 66 IT Act), installing tracking apps/spyware, impersonation (Section 66D IT Act), sharing private images without consent (Section 66E IT Act), or persistently tracking a woman's electronic communications despite clear disinterest (Section 78 BNS cyber stalking). Under the Digital Personal Data Protection Act, 2023 (as operationalised), systematic corporate scraping or processing of personal data also requires lawful consent or legitimate statutory grounds.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a wife or husband submit a secretly recorded phone call in a divorce or maintenance case?",
        answer:
          "Yes. In Vibhor Garg v. Neha (July 2025), the Supreme Court affirmed that secretly recorded spousal conversations are admissible in matrimonial proceedings if they are relevant, the voice is identified, tampering is ruled out, and electronic-evidence requirements (Section 63 BSA) are complied with.",
      },
      {
        question: "Is it legal to put call-recording spyware on my spouse's or employee's phone?",
        answer:
          "No. Installing hidden spyware or accessing someone's private device/WhatsApp without their consent is an offence under Sections 43 and 66 of the IT Act, 2000 (punishable with up to 3 years imprisonment and fine) and can also attract cyber-stalking charges.",
      },
      {
        question: "Can a company record customer-support or employee calls in India?",
        answer:
          "Businesses routinely record customer-care and work calls on company-owned systems, typically with an automated 'this call may be recorded for quality and training purposes' disclaimer and clear employee IT-policy consent to comply with privacy and data-protection standards.",
      },
      {
        question: "What if the other party denies that the voice on the recording is theirs?",
        answer:
          "The court can direct the speaker to provide a voice sample for forensic spectrographic comparison at a Forensic Science Laboratory (FSL). The Supreme Court in Ritesh Sinha v. State of U.P. (2019) held that Magistrates have power to order voice samples during investigation without violating Article 20(3).",
      },
    ],
    relatedSlugs: [
      "domestic-violence-498a-bns-85-india",
      "mutual-consent-divorce-india",
      "recover-money-from-friend-india",
    ],
  },
  {
    slug: "marriage-registration-foreign-kinship-rules-india",
    title:
      "Marriage Registration, Foreign Spouse & Kinship (Prohibited Degrees) Rules in India",
    shortTitle: "Marriage Registration & Kinship",
    metaTitle:
      "Marriage Registration Rules in India: Foreign Nationals, Special Marriage Act & Cousin Marriage Law",
    metaDescription:
      "Complete Indian legal guide to compulsory marriage registration (Seema v. Ashwani Kumar), marrying a foreign national under the Special Marriage Act 1954 & Foreign Marriage Act 1969, and prohibited degrees / sapinda kinship rules.",
    category: "Family Law",
    primaryStatutes: [
      "Sections 5, 7 & 8, Hindu Marriage Act, 1955",
      "Sections 4, 5, 15 & 16, Special Marriage Act, 1954",
      "Sections 4, 17 & 18, Foreign Marriage Act, 1969",
    ],
    lastUpdated: "2026-11-30",
    readingMinutes: 8,
    directAnswer:
      "Following the Supreme Court's directive in Seema v. Ashwani Kumar (2006), all marriages in India across religions are compulsorily registrable under state rules—though non-registration alone does not invalidate a properly solemnised Hindu or Muslim marriage, it deprives couples of vital legal proof for visas, passports, and inheritance. Inter-nationality marriages in India are typically solemnised under the Special Marriage Act, 1954 (with a 30-day public notice and Single Status/NOC certificate), while marriages abroad with at least one Indian citizen can be solemnised or registered at an Indian Embassy under the Foreign Marriage Act, 1969. Indian statutes bar marriages within 'prohibited degrees' (including first cousins) and Hindu 'sapinda' relationships unless a recognised custom permits them.",
    statuteMappings: [
      {
        subject: "Registration of Hindu Marriages",
        currentProvision: "Section 8, Hindu Marriage Act, 1955",
        note: "Facilitates proof of an already solemnised Hindu marriage; omission to register attracts state-rule fines but does not void a valid ceremony.",
      },
      {
        subject: "Civil & Inter-Faith / Foreigner Marriage in India",
        currentProvision: "Sections 4–16, Special Marriage Act, 1954",
        note: "Secular civil marriage open to any two eligible persons (including an Indian citizen and a foreign national) regardless of religion; requires 30-day notice and 3 witnesses.",
      },
      {
        subject: "Marriage of Indian Citizen Abroad",
        currentProvision: "Sections 4, 17 & 18, Foreign Marriage Act, 1969",
        note: "Allows solemnisation before an Indian diplomatic Marriage Officer abroad or registration of a marriage performed under foreign local law; matrimonial reliefs follow the Special Marriage Act.",
      },
      {
        subject: "Prohibited Degrees & Sapinda Kinship Bars (Hindus)",
        currentProvision: "Sections 5(iv) & 5(v), Hindu Marriage Act, 1955",
        note: "Prohibits marriage within degrees of prohibited relationship (including first cousins, uncles/aunts) and sapinda relations (3 generations maternal / 5 paternal), unless custom governing each party permits it.",
      },
      {
        subject: "Prohibited Degrees in Civil Marriages",
        currentProvision: "Section 4(d) & First Schedule, Special Marriage Act, 1954",
        note: "Lists prohibited degrees (including first cousins, though not second cousins); relaxed only where a custom governing at least one party is officially notified by the State Government.",
      },
    ],
    keyTimelines: [
      {
        stage: "Minimum Legal Age for Marriage",
        limit: "21 years (groom) / 18 years (bride)",
        detail:
          "Uniform statutory minimum across the Hindu Marriage Act, Special Marriage Act, Foreign Marriage Act, and Prohibition of Child Marriage Act, 2006.",
      },
      {
        stage: "Special Marriage Act Notice & Residency",
        limit: "30 days residence + 30 days notice",
        detail:
          "At least one party must reside in the Marriage Officer's district for 30 days before filing notice; solemnisation occurs after a 30-day objection window (valid for 3 months).",
      },
      {
        stage: "State Marriage Registration Window",
        limit: "Usually 30 to 90 days post-ceremony",
        detail:
          "Most state registration rules prescribe filing within 30–90 days of the religious ceremony; delayed registration remains possible with a late fee or affidavit.",
      },
    ],
    steps: [
      {
        title: "Confirm statutory eligibility and kinship rules",
        description:
          "Verify legal age (21/18), single marital status (or final divorce decree / spouse's death certificate), sound mind, and that the couple does not fall within prohibited degrees or sapinda rules without valid custom.",
      },
      {
        title: "Choose the correct registration or solemnisation statute",
        description:
          "If both spouses are Hindu/Sikh/Jain/Buddhist and already completed a valid ceremony, register under Section 8 HMA (or State Compulsory Registration Act). For inter-faith or Indian–foreigner civil marriages in India, apply under the Special Marriage Act, 1954.",
      },
      {
        title: "Prepare foreign-national documentation (for inter-nationality marriages)",
        description:
          "The foreign spouse must provide a valid passport, valid Indian visa, proof of stay/residence, and an Embassy-issued 'No Objection Certificate' (NOC) / Certificate of No Impediment / Single Status Affidavit (apostilled where required).",
      },
      {
        title: "Submit online/office application and serve 30-day notice (for SMA)",
        description:
          "File Form I with the jurisdictional Sub-Registrar / Marriage Officer along with address proofs, age proofs, and photographs. For SMA solemnisation, complete the mandatory 30-day notice period.",
      },
      {
        title: "Appear with witnesses and collect the Marriage Certificate",
        description:
          "Both spouses and the required witnesses (2 under most HMA state rules; 3 under SMA and Foreign Marriage Act) sign the register before the Marriage Officer and receive the official Marriage Certificate (which can later be MEA-apostilled for overseas visas).",
      },
    ],
    documents: [
      "Age proof of both parties (Birth Certificate, Class 10 Marksheet, or Passport)",
      "Address proof of both parties (Aadhaar, Passport, Voter ID, or local residence proof for 30 days under SMA)",
      "Marital status affidavits; divorce decree or previous spouse's death certificate (if remarrying)",
      "For foreign nationals: valid passport, valid Indian visa, and Embassy NOC / Single Status Certificate",
      "For already solemnised ceremonies: wedding invitation card, ceremony photographs, and priest/Nikahnama/Anand Karaj certificate",
      "ID proofs and photographs of 2 to 3 adult witnesses",
    ],
    landmarkCases: [
      {
        name: "Seema v. Ashwani Kumar",
        citation: "(2006) 2 SCC 578",
        principle:
          "Supreme Court directed all States and Union Territories to make registration of marriages of Indian citizens across all religions compulsory to protect women's and children's legal rights.",
      },
      {
        name: "Dolly Rani v. Manish Kumar Chanchal",
        citation: "2024 INSC 355",
        principle:
          "Supreme Court clarified that under the Hindu Marriage Act, a valid marriage requires actual performance of requisite religious ceremonies (such as saptapadi where applicable); a registration certificate alone does not create a valid Hindu marriage without solemnisation.",
      },
      {
        name: "Pranav Kumar Mishra v. Govt. of NCT of Delhi",
        citation: "2009 (Delhi HC)",
        principle:
          "High Court struck down the intrusive practice of sending Special Marriage Act notices to parents' residential addresses, holding that adult couples have a right to privacy in civil marriages.",
      },
    ],
    sections: [
      {
        id: "inter-nationality-marriages",
        heading: "How Inter-Nationality Marriages Work in India and Abroad",
        paragraphs: [
          "An Indian citizen can legally marry a foreign national in India under the Special Marriage Act, 1954—even if one or both partners are foreign nationals—so long as at least one partner has resided in the Marriage Officer's district for 30 days before filing notice. If both partners are Hindus (including a foreign national of Hindu faith), they may alternatively marry under the Hindu Marriage Act and register under Section 8.",
          "If the wedding takes place outside India, the couple can either solemnise it before an Indian Embassy/Consulate Marriage Officer under Section 4 of the Foreign Marriage Act, 1969, or marry under the foreign country's local law and later register that marriage at the Indian Mission under Section 17. A foreign marriage certificate alone is generally recognised in India if valid under local law, but MEA apostille or Embassy registration simplifies OCI applications, spousal visas, and property/inheritance matters.",
        ],
      },
      {
        id: "kinship-prohibited-degrees",
        heading: "Kinship Restrictions: First Cousins, Sapinda Rules & Customary Exceptions",
        paragraphs: [
          "Indian family statutes impose strict kinship limits to prevent consanguineous marriages, though the exact rules differ by statute and community custom. Under the Hindu Marriage Act, 1955, Section 5(iv) bars marriages within 'degrees of prohibited relationship' (lineal ascendants/descendants, siblings, uncles/aunts, nieces/nephews, and first cousins), and Section 5(v) additionally bars 'sapinda' marriages—extending up to 3 generations through the mother and 5 generations through the father (which covers second cousins).",
          "Crucially, both Sections 5(iv) and 5(v) of the Hindu Marriage Act contain a customary exception: where a long-standing, continuous, and valid custom governing both parties permits such a marriage (for example, cross-cousin or maternal-uncle marriages in certain South Indian communities), the marriage is valid. Under Muslim personal law, first-cousin marriages are permitted, whereas under the Special Marriage Act, 1954, first cousins fall inside the First Schedule of prohibited degrees unless a custom governing at least one party is notified by the State Government in the Official Gazette. A marriage violating prohibited degrees or sapinda rules without a valid custom is void ab initio under Section 11 HMA / Section 24 SMA.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is an unregistered Hindu or Muslim marriage invalid in India?",
        answer:
          "No. A properly solemnised religious marriage remains legally valid even if unregistered. However, registration is compulsorily directed across states (Seema v. Ashwani Kumar), may attract a small late-registration penalty, and is practically indispensable for visas, passports, bank nominations, and family court claims.",
      },
      {
        question: "Can a foreign national marry an Indian citizen on a tourist visa?",
        answer:
          "Yes, a valid visa (including a tourist visa) is generally accepted for solemnising a marriage under the Special Marriage Act, 1954, provided the 30-day residency requirement is satisfied by at least one partner (usually the Indian citizen) and the foreign spouse submits a Single Status Certificate / Embassy NOC.",
      },
      {
        question: "Are cousin marriages legal in India?",
        answer:
          "It depends on the governing law and custom. Under the Hindu Marriage Act, first-cousin and sapinda marriages are void unless a proven custom governing the parties permits them (as exists in several South Indian communities). Under Muslim personal law, cousin marriage is permitted. Under the Special Marriage Act, first cousins are within prohibited degrees unless relaxed by a State-notified custom.",
      },
      {
        question: "Does a Marriage Certificate prove a Hindu marriage if no ceremony took place?",
        answer:
          "No. In Dolly Rani v. Manish Kumar Chanchal (2024), the Supreme Court held that under Section 7 of the Hindu Marriage Act, a valid Hindu marriage requires performance of customary rites and ceremonies. A certificate obtained without an actual ceremony does not confer valid marital status under HMA (couples wishing a ceremony-free civil wedding must marry under the Special Marriage Act).",
      },
    ],
    relatedSlugs: [
      "mutual-consent-divorce-india",
      "child-custody-maintenance-india",
      "domestic-violence-498a-bns-85-india",
    ],
  },
];
