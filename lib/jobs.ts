export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: string;
  match: number;
  tags: string[];
  meta: string[];
  salary: string;
  posted: string;
  applicants: string;
  isTop?: boolean;
};

export const jobs: Job[] = [
  {
    id: "ux-designer",
    title: "UX Designer",
    company: "Company name",
    location: "Ann Arbor, MI",
    mode: "Remote",
    match: 93,
    tags: ["United States", "5+ years exp", "Internship", "Remote", "Mid Level"],
    meta: ["5+ years exp", "Internship", "Remote"],
    salary: "$90K/yr - $130K/yr",
    posted: "2 hours ago",
    applicants: "27 applicants",
    isTop: true
  },
  {
    id: "web-app-dev",
    title: "Web Application Developer",
    company: "Backd Business Funding",
    location: "Austin, Texas Metropolitan Area",
    mode: "On-site",
    match: 64,
    tags: ["Full time", "0 of 3 skills match", "Mid Level", "$65/yr - $70/yr"],
    meta: ["Full time", "0 of 3 skills match", "Mid Level"],
    salary: "$65/yr - $70/yr",
    posted: "1 hours ago",
    applicants: "25 applicants",
    isTop: true
  },
  {
    id: "network-engineer",
    title: "Software Engineer, Network Infrastructure",
    company: "Cursor AI",
    location: "Sunnyvale, CA",
    mode: "On-site",
    match: 93,
    tags: ["Full time", "5+ years exp", "Mid Level", "$161K/yr - $239K/yr"],
    meta: ["Full time", "5+ years exp", "Mid Level"],
    salary: "$161K/yr - $239K/yr",
    posted: "2 hours ago",
    applicants: "25 applicants"
  },
  {
    id: "fullstack-web-dev",
    title: "Full-Stack Software Engineer (Web Developer)",
    company: "Simons Foundation",
    location: "New York, NY",
    mode: "On-site",
    match: 82,
    tags: ["Full time", "5+ years exp", "Mid Level", "$125K/yr - $140K/yr"],
    meta: ["Full time", "5+ years exp", "Mid Level"],
    salary: "$125K/yr - $140K/yr",
    posted: "3 hours ago",
    applicants: "18 applicants"
  }
];

export type JobDetail = {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: string;
  match: number;
  salary: string;
  posted: string;
  applicants: string;
  badges: string[];
  summary: string;
  skills: string[];
  required: string[];
  preferred: string[];
  responsibilities: string[];
  benefits: string[];
  companyAbout: string;
};

export const jobDetails: JobDetail[] = [
  {
    id: "ux-designer",
    title: "UX Designer",
    company: "Company name",
    location: "Ann Arbor, MI",
    mode: "Remote",
    match: 93,
    salary: "$90K/yr - $130K/yr",
    posted: "2 hours ago",
    applicants: "27 applicants",
    badges: ["United States", "5+ years exp", "Internship", "Remote", "Mid Level"],
    summary:
      "Job description Job description Job description Job description Job description Job description Job description Job description Job description Job description.",
    skills: [
      "Accidental Death and Dismemberment (AD&D)",
      "Amazon Web Services (AWS)",
      "Analysis Skills",
      "DevOps",
      "Apache ActiveMQ",
      "Application Programming Interface (API)",
      "Call Center",
      "Change Control"
    ],
    required: [
      "3+ years of design experience",
      "3+ years of delivering design solutions as a UX designer or interaction designer",
      "Have an available online portfolio",
      "Experience prototyping (HTML, XHTML, JavaScript, CSS, Flash or Flash Catalyst, or Axure)"
    ],
    preferred: [
      "2+ years of mass-market consumer web/mobile products experience",
      "Experience working in a collaborative team and directly with developers for implementation of designs"
    ],
    responsibilities: [
      "Collaborate with product, engineering, sales, and research from design concept to design solution.",
      "Plan and conduct design reviews, ensuring consistent patterns for interaction models and user experience.",
      "Work in a start-up style environment, where iteration is encouraged and ownership is expected.",
      "Communicate interactive design concepts clearly and persuasively across audiences and levels.",
      "Work with product managers to develop shared vision and use research data to identify opportunities."
    ],
    benefits: [
      "Remote Flexibility: Work from anywhere when you're most productive and happy.",
      "Equity Options: Become a shareholder through our stock options plan.",
      "Meal Vouchers: Enjoy an E&Y6 meal voucher on the go.",
      "Lunch at the Office: If you're in Bologna, join us for lunch at the office.",
      "Health Coverage: Comprehensive support through the Metasalute Health Assistance Fund.",
      "Birthday Bliss: Celebrate your day with an extra day off, just for you.",
      "Mental Wellness: Free access to iFeel, our psychological support platform.",
      "International Environment: Grow your language skills while working with a diverse global team."
    ],
    companyAbout:
      "Kforce has a client that is seeking a UX Developer in Madison, WI. In an ideal scenario, we would be bringing in someone that has the skills to work directly in our codebases (mostly within our large legacy Angular and an older React app). We are open to migrating the UX extension (JavaScript) to Streamlit or Python currently, but we'd also be open to migrating this to some React/Angular/other frameworks."
  }
];

export const getJobDetail = (id: string): JobDetail | undefined =>
  jobDetails.find((job) => job.id === id);
