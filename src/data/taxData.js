export const COMPANY_INFO = {
  name: "ClearTax Filer",
  tagline: "Say Goodbye to Tax Stress",
  subtagline: "Simplifying Taxation, Amplifying Savings",
  phone: "+1 626 382 3299",
  phoneFormatted: "+1 (626) 382-3299",
  whatsapp: "+16263823299",
  whatsappUrl: "https://wa.me/16263823299?text=Hi%20ClearTax%20Filer%2C%20I%20would%20like%20to%20get%20a%20free%20tax%20draft.",
  email: "hello@cleartaxfiler.com",
  supportEmail: "support@cleartaxfiler.com",
  address: "405 State Highway 121, Suite A250, Lewisville, TX",
  stats: {
    returnsFiled: "75,000+",
    yearsInBusiness: "20+",
    satisfactionRate: "99.8%",
    averageDraftHours: "24 Hours",
    averageSavings: "$2,850"
  }
};

export const SERVICES = [
  {
    id: "fed-state",
    category: "individual",
    title: "Federal & State Tax Filing",
    code: "Form 1040 / 1040-SR",
    badge: "Most Popular",
    priceFed: 40,
    priceState: 30,
    turnaround: "24-48 Hours",
    description: "End-to-end preparation of standard federal income tax return and individual state returns with guaranteed maximum refunds.",
    features: [
      "W-2 wage & salary reporting",
      "Standard or itemized deductions analysis",
      "Federal & state e-file included",
      "Child tax & earned income credit optimization",
      "Triple-checked by Certified Public Accountants (CPA)"
    ]
  },
  {
    id: "fbar-fatca",
    category: "cross-border",
    title: "FBAR & FATCA Compliance",
    code: "FinCEN Form 114 & Form 8938",
    badge: "Specialized",
    priceFed: 65,
    priceState: 0,
    turnaround: "24-48 Hours",
    description: "Mandatory reporting of foreign financial bank accounts, fixed deposits, mutual funds, and overseas assets to avoid severe IRS penalties.",
    features: [
      "FinCEN 114 reporting for accounts over $10,000",
      "FATCA Form 8938 asset declaration",
      "Dual taxation relief under DTAA",
      "Exchange rate compliance & verification",
      "Protection against civil non-willful penalties"
    ]
  },
  {
    id: "itin-processing",
    category: "compliance",
    title: "ITIN Processing & Spouse Election",
    code: "IRS Form W-7 & 6013(g)/(h)",
    badge: "IRS Authorized",
    priceFed: 100,
    priceState: 30,
    turnaround: "Prompt Assistance",
    description: "IRS Individual Taxpayer Identification Number application for spouses, children, and non-resident dependents without SSNs.",
    features: [
      "Complete Form W-7 preparation",
      "Spousal Joint Election for non-resident spouses",
      "Document certification guidance",
      "Certified Acceptance Agent (CAA) paper filing package",
      "IRS status tracking & follow-up"
    ]
  },
  {
    id: "non-resident",
    category: "individual",
    title: "Non-Resident Tax Returns",
    code: "Form 1040-NR",
    badge: "Visa Filers",
    priceFed: 80,
    priceState: 30,
    turnaround: "24-48 Hours",
    description: "Specialized tax filing for international students (F-1 OPT/CPT), scholars (J-1), and foreign workers (H-1B first year) under treaty agreements.",
    features: [
      "Substantial Presence Test calculation",
      "Tax treaty article exemptions (e.g., Article 21(2))",
      "Dual-status alien return handling",
      "FICA Medicare & Social Security refund claims",
      "Form 8843 compliance"
    ]
  },
  {
    id: "amendment-filing",
    category: "compliance",
    title: "Amendment Filing (Past Years)",
    code: "Form 1040-X",
    badge: "Refund Recovery",
    priceFed: 75,
    priceState: 30,
    turnaround: "48 Hours",
    description: "Correct mistakes or missed deductions on prior tax returns within the 3-year statute of limitations to claim back unclaimed refund checks.",
    features: [
      "Review of past 3 years' filed returns",
      "Retroactive claiming of education/child credits",
      "Correction of filing status or dependent errors",
      "Penalty reversal submissions",
      "E-file & paper mailing compilation"
    ]
  },
  {
    id: "freelance-1099",
    category: "individual",
    title: "Freelancer & Gig Economy (1099)",
    code: "Schedule C & 1099-NEC/MISC",
    badge: "High Deductions",
    priceFed: 80,
    priceState: 31,
    turnaround: "24-48 Hours",
    description: "Maximum expense write-offs for independent contractors, freelancers, Uber/Lyft drivers, tech consultants, and 1099 earners.",
    features: [
      "Home office & mileage write-offs",
      "Equipment, software & internet deductions",
      "Self-employment tax (SE Tax) minimization",
      "Quarterly estimated tax schedule",
      "Schedule SE & Schedule 1-3 completion"
    ]
  },
  {
    id: "s-corp",
    category: "business",
    title: "S-Corporation Tax Return",
    code: "Form 1120-S & Schedule K-1",
    badge: "Corporate",
    priceFed: 199,
    priceState: 49,
    turnaround: "3-5 Business Days",
    description: "Comprehensive federal and state filing for S-Corps with pass-through taxation to shareholder K-1 forms.",
    features: [
      "Balance sheet reconciliation (Schedule L)",
      "Shareholder K-1 distribution generation",
      "Reasonable officer compensation review",
      "State corporate franchise tax filings",
      "Bookkeeping review & adjustments"
    ]
  },
  {
    id: "llc-corp",
    category: "business",
    title: "LLC & Partnership Tax Filing",
    code: "Form 1065 / Schedule C",
    badge: "Business",
    priceFed: 169,
    priceState: 45,
    turnaround: "3-5 Business Days",
    description: "Single-member and multi-member LLC taxation, operational expense deductions, and partner allocation reporting.",
    features: [
      "Multi-member Form 1065 or Single-member Schedule C",
      "State-specific annual report & franchise filing",
      "Capital accounts & distribution schedules",
      "Depreciation schedules (MACRS / Section 179)",
      "Business expense categorization audit"
    ]
  },
  {
    id: "indian-tax",
    category: "cross-border",
    title: "Indian Tax Filing for NRIs",
    code: "ITR-1, 2 & 3 / DTAA",
    badge: "Cross-Border",
    priceFed: 85,
    priceState: 0,
    turnaround: "48-72 Hours",
    description: "Complete tax compliance in India for US-based NRIs with NRO/NRE deposits, mutual funds, capital gains from real estate or shares.",
    features: [
      "Form 67 foreign tax credit filing",
      "Capital gains computation on Indian property & stocks",
      "TDS refund claims from NRO interest",
      "Elimination of double taxation under Article 25",
      "Filing with Indian Income Tax Department"
    ]
  },
  {
    id: "audit-representation",
    category: "compliance",
    title: "IRS Audit Defense & Representation",
    code: "Circular 230 / Power of Attorney",
    badge: "Protected",
    priceFed: 120,
    priceState: 0,
    turnaround: "Priority 24/7",
    description: "Direct representation before the IRS by Enrolled Agents and CPAs when you receive audit letters, CP2000, or deficiency notices.",
    features: [
      "Direct IRS communication via Form 2848",
      "Notice response drafting and documentation package",
      "Penalty abatement requests (First-Time Abatement)",
      "Installment agreement negotiation",
      "Taxpayer peace of mind with zero direct confrontation"
    ]
  }
];

export const PRICING_TABLE = [
  {
    title: "Federal – Standard Tax Return",
    form: "Form 1040",
    federal: 40,
    state: 30,
    highlight: true,
    tag: "Best for W-2 Employees",
    desc: "Single or Married filing jointly with W-2 wages and standard deduction."
  },
  {
    title: "Federal – Itemized Tax Return",
    form: "Schedule A + Form 1040",
    federal: 100,
    state: 30,
    highlight: false,
    tag: "Homeowners & High Deductions",
    desc: "Mortgage interest, real estate taxes, charitable gifts, and medical deductions."
  },
  {
    title: "Federal – Form 1040-NR",
    form: "1040-NR Non-Resident",
    federal: 80,
    state: 30,
    highlight: false,
    tag: "H-1B / L-1 / OPT Students",
    desc: "Non-resident treaty filings, F-1 visa OPT, and students with US-sourced income."
  },
  {
    title: "Federal – Schedule C & 1099-MISC/NEC",
    form: "Schedule C / SE",
    federal: 80,
    state: 31,
    highlight: false,
    tag: "Freelancers & Contractors",
    desc: "Contractors, gig workers, and self-employed professionals with expense deductions."
  },
  {
    title: "Federal – ITIN Guidance & Paper Filing",
    form: "Form W-7",
    federal: 100,
    state: 30,
    highlight: false,
    tag: "Dependents Without SSN",
    desc: "IRS application for individual taxpayer ID number for foreign dependents."
  },
  {
    title: "Federal – ITIN Spouse Election",
    form: "Form W-7 + IRC 6013(g)",
    federal: 100,
    state: 30,
    highlight: false,
    tag: "Save with Married Jointly",
    desc: "Electing non-resident spouse as resident to unlock higher standard deduction."
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Initial Check & Document Upload",
    short: "Upload securely in 5 mins",
    desc: "Upload your W-2s, 1099s, and basic details through our encrypted portal from your phone or laptop. No boring paper forms or complex spreadsheets.",
    icon: "FileUp",
    guarantee: "100% Encrypted & Bank-Grade Secure"
  },
  {
    step: "02",
    title: "Enrolled Agent (EA) Preparation",
    short: "Free Tax Draft in 24 Hours",
    desc: "Our IRS-certified Enrolled Agents examine every eligible credit, deduction, and treaty benefit. We prepare a detailed line-by-line draft and send it for your review before charging any filing fee.",
    icon: "FileSearch",
    guarantee: "Zero Upfront Cost & Line-by-Line Breakdown"
  },
  {
    step: "03",
    title: "CPA Final Review & Secure E-File",
    short: "Triple-Checked IRS E-Filing",
    desc: "A licensed Certified Public Accountant (CPA) conducts an exhaustive final quality audit. Once you approve, we electronically file your return directly with the IRS and State departments.",
    icon: "ShieldCheck",
    guarantee: "100% Accuracy & Maximum Refund Guaranteed"
  }
];

export const REVIEWS = [
  {
    name: "Vikram S.",
    role: "Senior Software Engineer @ AWS",
    location: "Seattle, WA",
    rating: 5,
    text: "Being on an H-1B visa with foreign bank accounts (FBAR) and stock sales (ESPP/RSU), my tax situation was overwhelming. ClearTax Filer sent me a complete tax draft in 20 hours with zero upfront fee! The CPA saved me over $2,400 in state tax credits I didn't even know existed.",
    service: "1040-NR & FBAR Filing"
  },
  {
    name: "Rachel M. Davis",
    role: "Marketing Agency Owner",
    location: "Dallas, TX",
    rating: 5,
    text: "My previous tax accountant was charging me $750 for an LLC tax return and taking 3 weeks. ClearTax Filer handled my S-Corp and personal 1040 with triple-checked accuracy for a fraction of that cost. Highly recommended for any small business!",
    service: "S-Corp & Personal 1040"
  },
  {
    name: "Anand & Priya P.",
    role: "Tech Consultant & Healthcare Professional",
    location: "San Jose, CA",
    rating: 5,
    text: "We needed ITIN processing with spouse election for Priya while she was on H-4. ClearTax guided us every step of the way without any hassle. The $40 federal standard pricing is unbeatable, and the WhatsApp customer support responds within minutes.",
    service: "ITIN & MFJ 1040"
  },
  {
    name: "Jason Miller",
    role: "Independent Design Consultant",
    location: "New York, NY",
    rating: 5,
    text: "As a 1099 freelancer, finding every single deduction is crucial. Their EA found home office write-offs and equipment deductions that bumped my refund by $1,800. Fast, transparent, and absolutely no hidden fees.",
    service: "1099 & Schedule C"
  }
];

export const FAQS = [
  {
    question: "What is the deadline for filing my US tax return?",
    category: "General",
    answer: "The federal tax return deadline is typically April 15th each year (or the next business day if April 15th falls on a weekend or holiday). If you need more time, we can file a free 6-month extension on your behalf (Form 4868), extending your filing deadline to October 15th. Note that an extension to file is not an extension to pay any taxes owed."
  },
  {
    question: "Can I file my taxes online, and is it 100% secure?",
    category: "Security",
    answer: "Yes! ClearTax Filer operates a 100% cloud-based, bank-grade encrypted platform (256-bit SSL encryption). We are an IRS Authorized e-File Provider and adhere strictly to Circular 230 regulations. Your sensitive personal identifiers and tax documents are never shared or sold."
  },
  {
    question: "How does the Free 24-Hour Tax Draft work?",
    category: "Process",
    answer: "Unlike other platforms that demand payment upfront before showing you anything, ClearTax Filer prepares your complete tax draft first. You upload your W-2s and documents, our Enrolled Agents calculate your refund and deductions line-by-line, and we send you the draft within 24 hours. You only pay our low transparent fee if you are 100% satisfied and want us to officially e-file it."
  },
  {
    question: "What documents do I need to prepare for tax filing?",
    category: "Preparation",
    answer: "Key documents include: W-2 forms from all employers, 1099 forms (1099-INT for interest, 1099-DIV for dividends, 1099-B for stocks/crypto, 1099-NEC/MISC for contractor income), Form 1098 for mortgage interest, Form 1098-T for tuition, childcare expense receipts, and foreign account statements (for FBAR if aggregate foreign balances exceeded $10,000 at any point)."
  },
  {
    question: "Do you specialize in H-1B, L-1, and F-1 OPT/CPT tax returns?",
    category: "Immigration & Non-Resident",
    answer: "Absolutely. Over 60% of our 75,000+ clients are non-resident aliens, tech visa holders, or international scholars. We calculate your Substantial Presence Test, apply tax treaty exemptions, file Form 8843, handle dual-status years, and help spouses obtain ITINs through certified paper filing."
  },
  {
    question: "What if I receive an IRS notice or audit inquiry later?",
    category: "Audit Defense",
    answer: "You are never alone. Since all our returns are triple-checked by licensed EAs and CPAs, our audit inquiry rate is near zero. However, if the IRS ever sends you a letter or request for clarification, our team provides full audit defense assistance and representation."
  },
  {
    question: "What if I owe money and cannot pay in full by the deadline?",
    category: "Payment",
    answer: "You should still file your tax return on time to avoid the 5% per month failure-to-file penalty (which is ten times higher than the failure-to-pay penalty). Our team can help you set up an IRS Online Payment Agreement or monthly installment plan directly with the IRS."
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Navigating the Latest IRS Guidelines for Small Businesses & LLCs",
    excerpt: "Crucial updates on Section 179 depreciation limits, Corporate Transparency Act (BOI) reporting, and deducting home office expenses.",
    date: "Tax Season 2024-2025",
    readTime: "5 min read",
    category: "Small Business",
    author: "ClearTax CPA Team"
  },
  {
    id: 2,
    title: "The Ultimate FBAR & FATCA Guide for US Residents & Visa Holders",
    excerpt: "Everything you need to know about reporting Indian bank accounts, NRE/NRO fixed deposits, mutual funds, and avoiding massive IRS penalties.",
    date: "Compliance Update",
    readTime: "7 min read",
    category: "Cross-Border",
    author: "Enrolled Agent Council"
  },
  {
    id: 3,
    title: "Tax Breaks & Credits: Maximizing Your Deductions this Year",
    excerpt: "How to claim the maximum Child Tax Credit, EV Clean Vehicle credits, energy-efficient home improvements, and student loan interest deductions.",
    date: "Refund Optimization",
    readTime: "4 min read",
    category: "Tax Tips",
    author: "Tax Advisory Group"
  },
  {
    id: 4,
    title: "H-1B, L-1 & OPT Tax Filing: The Top 5 Mistakes to Avoid",
    excerpt: "Why filing 1040 instead of 1040-NR can jeopardize your green card path, and how the US-India Tax Treaty Article 21(2) saves thousands.",
    date: "Visa Compliance",
    readTime: "6 min read",
    category: "Non-Resident",
    author: "Immigration Tax Desk"
  }
];

export const DOCUMENT_CHECKLIST = [
  {
    category: "Personal & Identification",
    items: [
      { id: "ssn", label: "SSN or ITIN for taxpayer, spouse, and dependents", required: true },
      { id: "dl", label: "Valid Driver's License or Government Photo ID", required: true },
      { id: "bank", label: "Bank Routing & Account Number for Direct Deposit Refund", required: true },
      { id: "prior_tax", label: "Copy of last year's Federal & State Tax Return (Form 1040)", required: false }
    ]
  },
  {
    category: "Income Documents",
    items: [
      { id: "w2", label: "Form W-2 from all employers during the tax year", required: true },
      { id: "1099nec", label: "Form 1099-NEC / 1099-MISC for freelance / contract income", required: false },
      { id: "1099int", label: "Form 1099-INT / 1099-DIV for bank interest and dividend income", required: false },
      { id: "1099b", label: "Form 1099-B for stock sales, ESPP, RSUs, or Crypto transactions", required: false },
      { id: "1099r", label: "Form 1099-R for retirement, 401(k), IRA distributions", required: false }
    ]
  },
  {
    category: "Deductions & Credits",
    items: [
      { id: "1098_mortgage", label: "Form 1098 for Mortgage Interest & Property Taxes paid", required: false },
      { id: "1098_t", label: "Form 1098-T for college tuition & student loan interest (1098-E)", required: false },
      { id: "childcare", label: "Childcare / Daycare provider receipts & Provider Tax ID", required: false },
      { id: "hsa", label: "Form 1099-SA / 5498-SA for Health Savings Account (HSA)", required: false },
      { id: "charity", label: "Charitable donation receipts (Cash and non-cash)", required: false }
    ]
  },
  {
    category: "Foreign Accounts & Cross-Border",
    items: [
      { id: "fbar_stmt", label: "Highest balance in foreign bank accounts, FDs, and mutual funds", required: false },
      { id: "foreign_inc", label: "Proof of foreign tax paid / Indian Form 26AS & AIS statement", required: false },
      { id: "w7_docs", label: "Certified passport copies for ITIN application (if applying for spouse/kid)", required: false }
    ]
  }
];
