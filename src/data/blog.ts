import type { BlogCategory, BlogPost } from "@/types";

export const blogCategories: BlogCategory[] = [
  {
    slug: "aca-reporting",
    title: "ACA Reporting",
    description: "Guides on ACA reporting, ALE status, IRS 1094 and 1095 forms, and penalty response.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-aca-reporting-readiness-review-hero.webp",
      alt: "Team reviewing ACA reporting readiness and filing data",
    },
  },
  {
    slug: "hr-compliance",
    title: "HR Compliance",
    description: "Practical HR compliance, policy, handbook, and risk management guidance.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-compliance-support-service-hero.webp",
      alt: "Consultants reviewing HR compliance policies and risk areas",
    },
  },
  {
    slug: "payroll-systems",
    title: "Payroll Systems",
    description: "Payroll platform selection, configuration, and multi-state payroll basics.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-payroll-benefits-system-review-table-hero.webp",
      alt: "Team reviewing payroll system reports and configuration",
    },
  },
  {
    slug: "benefits-administration",
    title: "Benefits Administration",
    description: "Benefits setup, eligibility, and administration for employers.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-benefits-administration-support-service-hero.webp",
      alt: "Team reviewing benefits administration setup and eligibility records",
    },
  },
  {
    slug: "hr-technology",
    title: "HR Technology",
    description: "HR system implementation, automation, and integration insights.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-hr-technology-automation-hub-hero.webp",
      alt: "Team reviewing HR technology and automation dashboards",
    },
  },
  {
    slug: "open-enrollment",
    title: "Open Enrollment",
    description: "Planning, setup, and communication for a smoother open enrollment.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-open-enrollment-setup-service-hero.webp",
      alt: "Team planning an open enrollment cycle",
    },
  },
  {
    slug: "employee-handbooks",
    title: "Employee Handbooks",
    description: "Creating and maintaining clear, current employee handbooks.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-employee-handbook-creation-management-service-hero.webp",
      alt: "HR consultant reviewing an employee handbook draft",
    },
  },
  {
    slug: "workforce-compliance",
    title: "Workforce Compliance",
    description: "Documentation, monitoring, and consistency across your workforce.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-workforce-compliance-monitoring-service-hero.webp",
      alt: "Team monitoring workforce compliance documentation",
    },
  },
  {
    slug: "reporting-data-insights",
    title: "Reporting and Data Insights",
    description: "Turning HR and payroll data into useful reporting.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-reporting-data-insights-service-hero.webp",
      alt: "Team reviewing HR and payroll reporting dashboards",
    },
  },
  {
    slug: "recruiting-onboarding",
    title: "Recruiting and Onboarding",
    description: "Hiring and onboarding processes that help new employees start strong.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-recruiting-onboarding-solutions-service-hero.webp",
      alt: "Team reviewing recruiting and onboarding process design",
    },
  },
  {
    slug: "training-development",
    title: "Training and Development",
    description: "Building practical training and leadership development programs.",
    heroImage: {
      src: "/images/services/freedom-hr-solutions-training-development-programs-service-hero.webp",
      alt: "Team planning training and leadership development programs",
    },
  },
  {
    slug: "organizational-change-management",
    title: "Organizational Change Management",
    description: "Helping teams navigate organizational and system change.",
    heroImage: {
      src: "/images/heroes/freedom-hr-solutions-hr-team-capacity-strategy-session-hero.webp",
      alt: "Team working through an organizational change and capacity strategy session",
    },
  },
];

export const blogCategoriesBySlug = Object.fromEntries(blogCategories.map((c) => [c.slug, c]));

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-aca-reporting",
    title: "What Is ACA Reporting? A Practical Guide for Employers",
    categorySlug: "aca-reporting",
    excerpt:
      "ACA reporting can feel confusing. Here is a clear, practical overview of what it is, who it applies to, and how employers can prepare.",
    meta: {
      title: "What Is ACA Reporting? A Guide for Employers",
      description:
        "A practical guide to ACA reporting requirements, Applicable Large Employer status, IRS 1094 and 1095 forms, and how employers can prepare accurate filings.",
    },
    published: true,
    datePublished: "2026-06-19",
    dateModified: "2026-08-04",
    primaryServiceSlug: "aca-reporting-consultant",
    hubSlug: "aca-reporting-compliance",
    relatedPostSlugs: ["hr-compliance-checklist-for-small-businesses", "open-enrollment-planning-checklist"],
    cta: {
      primary: { label: "Request ACA Reporting Review", href: "/request-assessment/" },
    },
    body: [
      {
        heading: "Key Takeaways",
        paragraphs: ["A quick summary before the full breakdown below."],
        bullets: [
          "ACA reporting means filing IRS Forms 1094-C and 1095-C to report employee health coverage offers.",
          "It generally applies to Applicable Large Employers, those averaging 50 or more full-time and full-time-equivalent employees.",
          "Accurate filings depend on clean, consistent data across payroll, benefits, and HR systems.",
          "Deadlines are set annually by the IRS and should be confirmed each filing year, not assumed.",
          "A short internal review before filing season catches most errors before they become IRS notices.",
        ],
      },
      {
        heading: "What does ACA reporting actually mean?",
        paragraphs: [
          "ACA reporting is the process employers use to report health coverage offers, employee eligibility, and coverage information to the IRS under the Affordable Care Act's employer mandate. It exists so the IRS can confirm whether applicable employers offered coverage that meets minimum value and affordability standards.",
          "For most employers, the concept isn't the hard part, the data is. Accurate reporting means pulling consistent information across payroll, benefits enrollment, and HR systems for every month of the year, which is where errors tend to originate. Businesses managing this through our [payroll, benefits, and HR management support](/services/payroll-benefits-hr-management/) generally have an easier time keeping that data aligned in the first place.",
        ],
      },
      {
        heading: "Who is required to file ACA reports?",
        paragraphs: [
          "ACA reporting responsibilities generally apply to Applicable Large Employers (ALEs), in general terms, an employer that averaged 50 or more full-time and full-time-equivalent employees during the prior calendar year.",
          "Headcount can shift throughout the year, especially for growing or seasonal businesses, so ALE status shouldn't be assumed from last year's number. Our [Applicable Large Employer Review](/services/applicable-large-employer-review/) looks at your actual employee counts and tells you clearly whether ALE reporting requirements apply to your business.",
          "Multi-state employers face an added layer of complexity here, since headcount, coverage offers, and eligibility rules can vary by location. If that describes your business, see how we support [multi-state employers with ACA reporting and compliance](/who-we-help/multi-state-employers/aca-reporting-compliance/).",
        ],
      },
      {
        heading: "What forms does ACA reporting require?",
        paragraphs: [
          "ACA reporting typically involves IRS Forms 1094-C and 1095-C. Form 1095-C reports coverage information for each full-time employee and is provided to both the employee and the IRS, while Form 1094-C is the transmittal summary filed with the IRS.",
          "Accurate forms depend entirely on the underlying data, coverage offers, eligibility windows, and enrollment details, being correct and consistent across the year. When that data is scattered across systems or updated inconsistently, form errors become far more likely, which is what a broader [ACA Compliance Review](/services/aca-compliance-review/) is built to catch before filing.",
        ],
      },
      {
        heading: "How can employers prepare for ACA reporting?",
        paragraphs: [
          "Start by confirming your Applicable Large Employer status rather than assuming it. Then organize your workforce, coverage, and eligibility data so it lines up consistently across payroll, benefits, and HR systems well before your filing window opens.",
          "If you're not sure where your ACA reporting risk actually sits, or whether it's part of a bigger picture, an [HR MRI Risk Assessment](/services/hr-mri-risk-assessment/) reviews ACA readiness alongside payroll, benefits, and documentation, and gives you a prioritized list of what to fix first.",
          "Freedom HR Solutions helps employers review requirements, organize data, prepare filing information, and respond if reporting issues come up. We do not provide legal advice or guarantee outcomes, but we help you approach reporting with a clear, organized process. Benefits administrators specifically can see how we support that ongoing work on our [ACA reporting support for benefits administrators](/who-we-help/benefits-administrators/aca-reporting/) page.",
        ],
      },
    ],
    faqs: [
      {
        question: "When are ACA forms typically due?",
        answer:
          "Deadlines are set by the IRS and can change year to year. Confirm current deadlines for the applicable tax year and plan your data review well ahead of them rather than waiting until the filing window opens.",
      },
      {
        question: "What if we already received an IRS notice?",
        answer:
          "We help you understand the notice and organize a practical, well-documented response. We do not provide legal advice or guarantee outcomes, but disorganized data is often what turns a routine notice into a longer problem.",
      },
      {
        question: "How do we know if we're an Applicable Large Employer?",
        answer:
          "ALE status is based on your average full-time and full-time-equivalent employee count in the prior calendar year, generally 50 or more. Because headcount changes, it's worth reviewing your actual numbers rather than assuming, our Applicable Large Employer Review does exactly that.",
      },
      {
        question: "Does ACA reporting apply the same way in every state?",
        answer:
          "The federal ACA reporting requirement itself doesn't vary by state, but some states layer on their own individual mandate reporting requirements. Multi-state employers should confirm requirements in every state where they have employees, not just their headquarters state.",
      },
      {
        question: "What's the difference between ACA reporting and an ACA compliance review?",
        answer:
          "ACA reporting is the annual filing itself, Forms 1094-C and 1095-C. An ACA compliance review looks earlier in the process, checking whether your coverage offers, eligibility tracking, and data are set up correctly so the reporting that follows is accurate.",
      },
    ],
  },
  {
    slug: "hr-compliance-checklist-for-small-businesses",
    title: "HR Compliance Checklist for Small Businesses",
    categorySlug: "hr-compliance",
    excerpt:
      "A practical HR compliance checklist to help small businesses find gaps in policies, documentation, payroll, and benefits before they become problems.",
    meta: {
      title: "HR Compliance Checklist for Small Businesses",
      description:
        "A practical HR compliance checklist for small businesses covering policies, documentation, payroll, benefits, and the steps to reduce avoidable risk.",
    },
    published: true,
    datePublished: "2026-06-19",
    primaryServiceSlug: "compliance-support",
    hubSlug: "hr-compliance",
    relatedPostSlugs: ["what-is-aca-reporting", "open-enrollment-planning-checklist"],
    body: [
      {
        heading: "Why small businesses face hidden HR risk",
        paragraphs: [
          "Small businesses often handle HR alongside everything else. That is normal, but it means policies and documentation can quietly fall behind as the company grows.",
          "A simple checklist helps you see where the gaps are before they create real problems.",
        ],
      },
      {
        heading: "Policies and documentation",
        paragraphs: ["Start with the foundation. Clear, current documentation supports consistency and makes reviews far less stressful."],
        bullets: [
          "Confirm you have a current employee handbook.",
          "Review policies so they match how the business actually operates.",
          "Make sure acknowledgments are collected and stored.",
          "Check that employee records are complete and organized.",
        ],
      },
      {
        heading: "Payroll and benefits",
        paragraphs: ["Payroll and benefits are where small errors become visible quickly. A periodic review keeps them accurate."],
        bullets: [
          "Verify employee classifications are reviewed.",
          "Confirm payroll configurations match current pay practices.",
          "Check benefits eligibility and enrollment data for consistency.",
          "Review whether ACA reporting responsibilities may apply.",
        ],
      },
      {
        heading: "Putting it together",
        paragraphs: [
          "If several items on this checklist raise questions, that is useful information. It tells you where to focus first.",
          "An HR MRI Risk Assessment can turn this checklist into a prioritized plan. Freedom HR Solutions helps small businesses identify gaps and improve their HR foundation without building a full internal HR department.",
        ],
      },
    ],
    faqs: [
      { question: "How often should we run through this checklist?", answer: "At least once a year, and after major changes such as significant growth or expanding into a new state." },
      { question: "Do we need an HR department to act on this?", answer: "No. Many small businesses work through these items with outside support rather than a full internal HR team." },
    ],
  },
  {
    slug: "open-enrollment-planning-checklist",
    title: "Open Enrollment Planning Checklist",
    categorySlug: "open-enrollment",
    excerpt:
      "Use this open enrollment planning checklist to prepare benefits plans, systems, communication, and reconciliation for a smoother enrollment season.",
    meta: {
      title: "Open Enrollment Planning Checklist",
      description:
        "An open enrollment planning checklist covering plan setup, system configuration, employee communication, testing, and post-enrollment reconciliation.",
    },
    published: true,
    datePublished: "2026-06-19",
    primaryServiceSlug: "open-enrollment-setup",
    hubSlug: "support-service-continuity",
    relatedPostSlugs: ["what-is-aca-reporting", "hr-compliance-checklist-for-small-businesses"],
    body: [
      {
        heading: "Start earlier than you think",
        paragraphs: [
          "Open enrollment runs more smoothly when preparation starts well before the window opens. Rushing setup is where errors tend to creep in.",
          "This checklist breaks preparation into clear stages so nothing important gets missed.",
        ],
      },
      {
        heading: "Before enrollment opens",
        paragraphs: ["Get the foundation right before employees ever log in."],
        bullets: [
          "Confirm plan options, rates, and eligibility rules.",
          "Configure benefits plans in your system.",
          "Test the employee enrollment experience end to end.",
          "Prepare clear employee communication about options and deadlines.",
        ],
      },
      {
        heading: "During enrollment",
        paragraphs: ["Stay close to the process so questions and issues are handled quickly."],
        bullets: [
          "Monitor enrollment progress and completion.",
          "Provide a clear channel for employee questions.",
          "Watch for configuration issues that affect elections.",
        ],
      },
      {
        heading: "After enrollment closes",
        paragraphs: [
          "The work is not done when the window closes. Reconciliation keeps your data accurate going into the new plan year.",
          "Freedom HR Solutions helps employers set up, test, communicate, and reconcile open enrollment so the season is less stressful for everyone involved.",
        ],
        bullets: [
          "Reconcile elections against payroll deductions.",
          "Confirm data flowed correctly to carriers and systems.",
          "Document any issues and fixes for next year.",
        ],
      },
    ],
    faqs: [
      { question: "How early should open enrollment planning start?", answer: "Several weeks ahead is a good target so there is time to configure, test, and communicate before the window opens." },
      { question: "What is the most overlooked step?", answer: "Post-enrollment reconciliation. Confirming elections against payroll and carrier data prevents problems in the new plan year." },
    ],
  },
];

export const blogPostsBySlug = Object.fromEntries(blogPosts.map((post) => [post.slug, post]));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPostsBySlug[slug];
}

export const publishedPosts = blogPosts.filter((post) => post.published);

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return publishedPosts.filter((post) => post.categorySlug === categorySlug);
}
