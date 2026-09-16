export interface Attorney {
  id: string;
  name: string;
  firm: string;
  prevFirm: string | null;
  practiceArea: string;
  title: string;
  bio: string;
  email: string | null;
  phone: string | null;
  enriched: boolean;
  status: "move" | "new" | "dept" | "stable";
  barAdmission: string;
  education: string;
  firstSeen: string;
  lastSeen: string;
}

export const PRACTICE_AREAS = [
  "Corporate / M&A",
  "Litigation",
  "Intellectual Property",
  "Real Estate",
  "Tax",
  "Employment & Labor",
  "Banking & Finance",
  "Restructuring",
];

export const FIRMS = [
  "Kirkland & Ellis",
  "Latham & Watkins",
  "Sullivan & Cromwell",
  "Skadden Arps",
  "Davis Polk",
  "Cravath Swaine",
  "Wachtell Lipton",
  "Paul Weiss",
  "Simpson Thacher",
  "White & Case",
  "Weil Gotshal",
  "Milbank",
  "Cleary Gottlieb",
  "Debevoise & Plimpton",
  "Quinn Emanuel",
  "Gibson Dunn",
];

export const ATTORNEYS: Attorney[] = [
  {
    id: "att-001", name: "Sarah Chen", firm: "Kirkland & Ellis", prevFirm: "Latham & Watkins",
    practiceArea: "Corporate / M&A", title: "Partner",
    bio: "Represents private equity sponsors and public companies in complex M&A transactions, leveraged buyouts, and carve-out acquisitions. Has led transactions with aggregate deal value exceeding $45B across technology, healthcare, and industrial sectors. Recognized by Chambers USA Band 1 for Corporate/M&A since 2022.",
    email: "s.chen.private@gmail.com", phone: "+1-312-555-0142", enriched: true,
    status: "move", barAdmission: "Illinois, New York", education: "Harvard Law School, J.D. 2009",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-002", name: "Michael Rodriguez", firm: "Sullivan & Cromwell", prevFirm: null,
    practiceArea: "Litigation", title: "Counsel",
    bio: "Joined from the DOJ Antitrust Division where he served as Senior Trial Attorney. Has first-chaired federal court trials in 12 antitrust matters. Focus on technology sector merger challenges and conduct investigations. Member of the ABA Antitrust Section Council.",
    email: "m.rodriguez.esq@outlook.com", phone: "+1-212-555-0398", enriched: true,
    status: "new", barAdmission: "New York, D.C.", education: "Stanford Law School, J.D. 2012",
    firstSeen: "2026-08-01", lastSeen: "2026-09-15"
  },
  {
    id: "att-003", name: "James Walsh III", firm: "—", prevFirm: "Skadden Arps",
    practiceArea: "Corporate / M&A", title: "Partner",
    bio: "Formerly led Skadden's cross-border M&A practice in New York. Advised European acquirers on US market entry transactions totaling $18B. Known for complex regulatory navigations involving CFIUS review. Departed August 2026, destination undisclosed.",
    email: null, phone: null, enriched: false,
    status: "dept", barAdmission: "New York", education: "NYU School of Law, J.D. 2008",
    firstSeen: "2024-03-15", lastSeen: "2026-08-01"
  },
  {
    id: "att-004", name: "Priya Sharma", firm: "Wachtell Lipton", prevFirm: null,
    practiceArea: "Tax", title: "Partner",
    bio: "Advises on tax structuring for REIT formations, partnership allocations, and cross-border holding structures. Regularly counsels Fortune 100 companies on tax-efficient supply chain and IP migration strategies. Co-authored 'International Tax Planning for Real Estate Funds' (Tax Law Review, 2023).",
    email: "priya.sharma.tax@protonmail.com", phone: "+1-212-555-0567", enriched: true,
    status: "stable", barAdmission: "New York", education: "Columbia Law School, J.D. 2011; LL.M. Tax, NYU 2012",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-005", name: "David Kim", firm: "Davis Polk", prevFirm: "Fish & Richardson",
    practiceArea: "Intellectual Property", title: "Partner",
    bio: "Patent litigation strategist with deep expertise in semiconductor architecture and biologics patents. Has managed ITC Section 337 investigations and PTAB inter partes reviews for clients including major chipmakers and pharmaceutical companies. Named IP Rising Star by Managing IP in 2024.",
    email: "d.kim.ip@icloud.com", phone: null, enriched: false,
    status: "move", barAdmission: "New York, USPTO", education: "MIT, B.S. EE 2007; Georgetown Law, J.D. 2010",
    firstSeen: "2024-06-01", lastSeen: "2026-09-15"
  },
  {
    id: "att-006", name: "Rachel Foster", firm: "Cravath Swaine", prevFirm: null,
    practiceArea: "Litigation", title: "Partner",
    bio: "Securities litigation and enforcement defense. Represents underwriters, issuers, and audit committees in federal securities class actions and SEC investigations. Has managed defense portfolios exceeding $2B in claimed damages. Vice Chair of NYC Bar Association Securities Litigation Committee.",
    email: "rfoster.law@pm.me", phone: "+1-212-555-0821", enriched: true,
    status: "stable", barAdmission: "New York, Connecticut", education: "Yale Law School, J.D. 2007",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-007", name: "Ahmed Hassan", firm: "White & Case", prevFirm: null,
    practiceArea: "Banking & Finance", title: "Counsel",
    bio: "Joined from Freshfields Bruckhaus Deringer London office. Focus on Islamic finance structuring, sukuk issuances, and Gulf sovereign wealth fund investments in European and US assets. Dual-qualified in England & Wales and New York. Fluent in Arabic, French, and English.",
    email: "a.hassan.law@gmail.com", phone: "+1-212-555-0933", enriched: true,
    status: "new", barAdmission: "New York, England & Wales", education: "Cambridge; King's College London, GDL/LPC",
    firstSeen: "2026-07-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-008", name: "Lisa Thompson", firm: "—", prevFirm: "Greenberg Traurig",
    practiceArea: "Real Estate", title: "Partner",
    bio: "Commercial real estate finance specialist. Structured and closed $3.2B in CMBS, mezzanine, and construction lending transactions. Represented institutional lenders and borrowers in office, multifamily, and mixed-use projects across 14 states. Departed July 2026.",
    email: null, phone: null, enriched: false,
    status: "dept", barAdmission: "New York, Florida", education: "University of Michigan Law School, J.D. 2006",
    firstSeen: "2024-03-15", lastSeen: "2026-07-01"
  },
  {
    id: "att-009", name: "Robert J. Chen", firm: "Simpson Thacher", prevFirm: "Cleary Gottlieb",
    practiceArea: "Tax", title: "Partner",
    bio: "International tax partner advising on cross-border restructurings, spin-offs, and tax-efficient supply chain arrangements for multinational corporations. Extensive experience with treaty-based structures and transfer pricing controversies. Previously spent 3 years at Cleary's Frankfurt office.",
    email: "r.j.chen@yahoo.com", phone: "+1-212-555-1247", enriched: true,
    status: "move", barAdmission: "New York", education: "Georgetown Law, J.D. 2009; LL.M. Tax 2010",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-010", name: "Jennifer Park", firm: "Paul Weiss", prevFirm: null,
    practiceArea: "Employment & Labor", title: "Partner",
    bio: "Employment class action defense for technology and financial services companies. Handles wage & hour, discrimination, whistleblower, and trade secret matters in federal and state courts. Lead counsel in 30+ class/collective actions. Named Labor & Employment Star by Benchmark Litigation.",
    email: "j.park.esq@outlook.com", phone: "+1-212-555-1388", enriched: true,
    status: "stable", barAdmission: "New York, California", education: "UC Berkeley School of Law, J.D. 2010",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-011", name: "William Drake", firm: "Weil Gotshal", prevFirm: null,
    practiceArea: "Restructuring", title: "Counsel",
    bio: "Restructuring and bankruptcy specialist. Advised on Chapter 11 cases with aggregate liabilities exceeding $22B across retail, energy, and hospitality sectors. Represents both debtors and official committees. Recognized for rapid case assessment and creative plan structures.",
    email: "w.drake.law@gmail.com", phone: null, enriched: false,
    status: "new", barAdmission: "New York, Delaware", education: "UVA School of Law, J.D. 2013",
    firstSeen: "2026-09-01", lastSeen: "2026-09-15"
  },
  {
    id: "att-012", name: "Maria Gonzalez", firm: "Milbank", prevFirm: "Quinn Emanuel",
    practiceArea: "Litigation", title: "Partner",
    bio: "Complex commercial litigation and international arbitration. Extensive experience in breach of contract, joint venture disputes, and post-M&A indemnification claims. Has handled matters before ICC, LCIA, and AAA tribunals. Fluent in Spanish and Portuguese. Previously spent 8 years at Quinn Emanuel.",
    email: "m.gonzalez.lit@protonmail.com", phone: "+1-212-555-1590", enriched: true,
    status: "move", barAdmission: "New York", education: "Columbia Law School, J.D. 2008",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-013", name: "Thomas Nakamura", firm: "Gibson Dunn", prevFirm: null,
    practiceArea: "Intellectual Property", title: "Partner",
    bio: "Leads patent prosecution and portfolio strategy for life sciences and medical device clients. Manages global patent families spanning 40+ jurisdictions. Former patent examiner at USPTO. Regularly advises on FTO analyses, licensing negotiations, and IP due diligence for M&A transactions.",
    email: "t.nakamura@pm.me", phone: "+1-213-555-2201", enriched: true,
    status: "stable", barAdmission: "California, USPTO", education: "UCLA, B.S. Biochem; Stanford Law, J.D. 2011",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-014", name: "Catherine O'Brien", firm: "Debevoise & Plimpton", prevFirm: null,
    practiceArea: "Banking & Finance", title: "Partner",
    bio: "Represents arrangers, agents, and borrowers in leveraged finance transactions including acquisition financings, dividend recapitalizations, and refinancings. Particular expertise in sponsor-backed credits and cross-border lending facilities. Active in LSTA committees on documentation standards.",
    email: "c.obrien.fin@gmail.com", phone: "+1-212-555-2455", enriched: true,
    status: "stable", barAdmission: "New York", education: "Fordham Law School, J.D. 2009",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
  {
    id: "att-015", name: "Marcus Williams", firm: "—", prevFirm: "Davis Polk",
    practiceArea: "Corporate / M&A", title: "Counsel",
    bio: "Previously advised on public company M&A, activism defense, and corporate governance. Represented boards and special committees in contested transactions. Known for shareholder engagement strategy and proxy advisory navigation. Departed September 2026.",
    email: null, phone: null, enriched: false,
    status: "dept", barAdmission: "New York", education: "Harvard Law School, J.D. 2013",
    firstSeen: "2024-06-01", lastSeen: "2026-09-01"
  },
  {
    id: "att-016", name: "Elena Volkov", firm: "Latham & Watkins", prevFirm: "Cleary Gottlieb",
    practiceArea: "Banking & Finance", title: "Partner",
    bio: "Structured finance and capital markets specialist. Advises issuers and underwriters on CLO formations, ABS transactions, and bespoke credit facilities. Previously spent 6 years in Cleary's London and Moscow offices covering CIS-region financings. Fluent in Russian.",
    email: "e.volkov.law@outlook.com", phone: "+1-212-555-2890", enriched: true,
    status: "move", barAdmission: "New York, England & Wales", education: "LSE, LL.B.; Columbia Law, LL.M. 2012",
    firstSeen: "2024-03-15", lastSeen: "2026-09-15"
  },
];
