export interface Job { role: string; org: string; dates: string; bullets: string[] }

export const JOBS: Job[] = [
  { role: 'Program Manager, Customer Experience', org: 'Spectrum (Charter Communications)', dates: 'September 2026 — Present', bullets: [
    'Lead the end to end transformation of Spectrum’s communications across the full onboarding journey, overseeing the transition from traditional SMS to interactive, personalized RCS Rich experiences.',
    'Oversee 18+ independent projects and have transformed 35+ separate comms into both English and Spanish RCS.',
    'Translate onboarding journeys into a sequenced portfolio of RCS use cases spanning order confirmation, shipment tracking, installation, activation, billing, promotional terms, reminders, and agreement completion.',
    'Work with content and creative teams to design experiences, and communications.',
    'Manage cross-functional delivery across customer experience, content, design, product, engineering, marketing, and delivery teams.',
  ] },
  { role: 'Independent Consultant — People & Business Operations', org: 'Self-Employed', dates: 'August 2020 — Present', bullets: [
    'Partner with 20+ organizations to design and scale internal programs, systems, and workflows supporting employee engagement, collaboration, and community building.',
    'Advise on strategy, communications, database architecture, platform selection, project management systems, and cross-functional knowledge sharing to enable scalable operations.',
    'Build and launch Airtable and Zapier-based systems supporting program tracking, participation metrics, and cross-team visibility; onboard and train 50+ users.',
  ] },
  { role: 'Program & Operations Manager', org: 'The Stamford Partnership', dates: 'September 2025 — July 2026', bullets: [
    'Led end-to-end delivery of 6 community-facing programs, owning operations, timelines, deliverables, and cross-partner coordination while designing processes to strengthen partner engagement and impact.',
    'Oversaw program budgets and financial reporting, maintaining transparency and alignment with funder and board expectations',
    'Built dashboards and reporting frameworks using Notion and Airtable to track participation, outcomes, and budget performance, enabling data-informed decision-making',
    'Cultivated and managed relationships with 20+ community partners, sponsors, and vendors to support long-term collaboration and program growth',
    'Owned internal and external communications reaching a 20,000-person distribution list, developing strategies that increased program awareness, stakeholder engagement, and community participation.',
    'Planned and executed annual fundraiser using Givebutter, for 125+ people, exceeding attendance goals and raising over $100k.',
  ] },
  { role: 'Program & Operations Manager — Learning & Development', org: 'Cisco', dates: 'June 2024 — July 2025', bullets: [
    "Delivered Illuminate/Edge Up, Cisco's global L&D program supporting 85,000+ employees and driving engagement, connection, and professional growth across regions and functions.",
    'Managed $9M+ program budget, overseeing forecasting, spend tracking, and financial reporting to support leadership decision-making and optimize resource allocation',
    'Identified, built and implemented KPI frameworks and feedback loops to measure program performance, improving accessibility, participation, and overall user experience and driving continuous program improvement',
    'Designed and scaled operational systems, workflows, and AI-assisted processes to support program delivery, increasing efficiency and cross-functional alignment across global teams.',
    'Partnered with cross-functional stakeholders across HR, product, and leadership to align program strategy with enterprise priorities and ensure successful execution',
  ] },
  { role: 'Talent Analyst', org: 'Create Venture Studio', dates: 'November 2021 — June 2022', bullets: [
    'Partnered with founders across 5+ startups on org design, headcount planning, and hiring strategy to support early-stage team growth',
    'Managed full-cycle recruiting across 5+ portfolio companies, from workforce planning and role scoping through offer and onboarding, ensuring a seamless candidate and stakeholder experience',
    'Coordinated operational initiatives and hiring across startups, balancing competing priorities and timelines in a fast-paced environment',
    'Optimized Greenhouse and Airtable to improve workflow efficiency, data accuracy, reporting visibility, and candidate pipeline management',
    'Led initiatives to support inclusive hiring practices and strengthen internal culture and community engagement across portfolio companies',
  ] },
  { role: 'Client Associate', org: 'Coleman Research', dates: 'July 2021 — November 2021', bullets: [
    'Recruited and onboarded 300+ C-suite and senior-level experts across industries to support client research engagements using LinkedIn Recruiter',
    'Supported multiple concurrent projects, coordinating timelines, expert availability, and deliverables to meet tight client deadlines',
    'Served as a primary liaison between clients and experts, ensuring clear communication and a seamless engagement experience',
    'Maintained detailed project records to support accurate tracking, reporting, and internal operations',
  ] },
  { role: 'Operations & Events Associate', org: 'Richmond Events', dates: 'July 2019 — April 2020', bullets: [
    'Supported planning and execution of 14 national events (200+ attendees each), managing logistics, vendor coordination, and on-site operations',
    'Owned key event operations, including vendor contracts, speaker coordination, and travel logistics to ensure seamless event delivery',
    'Partnered with executive leadership on operational planning and internal processes to support day-to-day business operations',
    'Selected by CEO to contribute to strategic initiatives, translating operational challenges into actionable business recommendations',
  ] },
  { role: 'Development Intern', org: 'Avail', dates: 'January 2019 — April 2019', bullets: [
    'Supported planning and execution of a 300+ attendee annual gala and silent auction, contributing to donor engagement and achieving fundraising goals',
    'Managed donation intake, stewardship tracking, and acknowledgements in Salesforce, ensuring data accuracy and timely donor communications',
    'Trained and coordinated volunteers to support seamless event execution',
    'Crafted and refined marketing and promotional materials for fundraising initiatives',
  ] },
  { role: 'Development and Research Intern', org: 'The Center for Jewish History', dates: 'August 2018 — December 2018', bullets: [
    "Maintained and updated donor records in Raiser's Edge, ensuring data accuracy and completeness for development reporting",
    'Supported fundraising and development initiatives, including donor research, reporting, and preparation for the annual gala',
    'Assisted with donor communications and database management to support ongoing engagement and outreach efforts',
  ] },
  { role: 'College Visit Coordinator', org: "The King's College", dates: 'August 2017 — May 2018', bullets: [
    'Planned and executed 8 large-scale campus visit weekends for 400+ prospective students and families, managing scheduling, logistics, and on-site programming',
    'Coordinated cross-functional stakeholders including faculty, staff, students, and alumni to deliver a cohesive visitor experience',
    'Recruited, trained, and scheduled 50+ volunteers, improving coordination efficiency and reducing scheduling conflicts',
    'Owned prospective student communications and Salesforce data integrity to support recruitment tracking and follow-up efforts',
  ] },
]

const fav = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
const si = (slug: string) => `https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${slug}.svg`

export const TOOLS: { name: string; icon?: string }[] = [
  { name: 'Adobe CS', icon: si('adobe') }, { name: 'Airtable', icon: si('airtable') }, { name: 'Asana', icon: si('asana') }, { name: 'Automations' },
  { name: 'Canva', icon: si('canva') }, { name: 'ChatGPT', icon: si('openai') }, { name: 'Claude', icon: fav('claude.ai') }, { name: 'CRMs' },
  { name: 'Figma', icon: si('figma') }, { name: 'Funraise', icon: fav('funraise.org') }, { name: 'Github', icon: si('github') },
  { name: 'Givebutter', icon: fav('givebutter.com') }, { name: 'Google Suite', icon: fav('google.com') }, { name: 'Greenhouse', icon: si('greenhouse') },
  { name: 'Hubspot', icon: si('hubspot') }, { name: 'Hootsuite', icon: si('hootsuite') }, { name: 'HRIS’s' }, { name: 'Jira', icon: '/assets/logos/jira.jpg' }, { name: 'Justworks', icon: fav('justworks.com') },
  { name: 'Mailchimp', icon: si('mailchimp') }, { name: 'Microsoft Office Suite', icon: fav('microsoft.com') }, { name: 'Miro', icon: fav('miro.com') },
  { name: 'Monday.com', icon: fav('monday.com') }, { name: 'Notion', icon: si('notion') }, { name: 'Salesforce', icon: si('salesforce') },
  { name: 'Slack', icon: si('slack') }, { name: 'Typeform', icon: si('typeform') }, { name: 'Vercel', icon: si('vercel') },
  { name: 'Webex', icon: fav('webex.com') }, { name: 'Zapier', icon: si('zapier') },
]

export const COMPETENCIES = [
  // Ordered so the chips pack onto as few lines as possible in the Resume page's column.
  'Change & Risk Management',
  'Stakeholder Engagement',
  'Systems & Workflow Design',
  'Agile & Waterfall Project Management',
  'Creative Program Management',
  'Program Lifecycle Management',
  'Cross-Functional Coordination',
  'Strategic Planning & Execution',
  'Vendor & Partner Management',
]
