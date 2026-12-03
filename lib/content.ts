export const site = {
  name: 'Sofiyat',
  fullName: 'Sofiyat Adeitan',
  role: 'Business Operations & Automation Specialist',
  email: 'adeitanmotunrayos@gmail.com',
  linkedin: 'https://linkedin.com/in/sofiyat-adeitan',
  upwork: 'https://www.upwork.com/freelancers/~01c2b0c1054933c629',
  youtube: 'https://youtube.com/playlist?list=PLSP-9s5ajIug',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const proof = [
  { value: '4', unit: 'yrs', label: 'In business operations' },
  { value: '300+', label: 'Automations built' },
  { value: '1,000+', label: 'Client hours on Upwork' },
  { value: '100%', label: 'Job Success score' },
  { value: '5.0', unit: '★', label: 'Client feedback' },
];

export const pains = [
  { icon: 'clock', t: 'Leads wait too long', d: 'Enquiries sit in an inbox while you are with a client, and the hottest ones go cold first.' },
  { icon: 'unplug', t: 'Your tools do not talk', d: 'The CRM, calendar, spreadsheets and invoices all hold a different version of the truth.' },
  { icon: 'copy', t: 'Onboarding by hand', d: 'Every new client means the same folders, emails and Slack messages, typed again.' },
  { icon: 'eye-off', t: 'No clear view of the work', d: 'Nobody can see who owns what, what is stuck, or what is due this week.' },
];

export const services = [
  {
    slug: 'operations-audit',
    icon: 'search-check',
    t: 'Operations audit',
    short: 'Find out what is slowing you down and what to fix first.',
    long: 'I map how work really moves through your business: leads, sales, onboarding, delivery and billing. You get a clear picture of the bottlenecks and a prioritised plan, so the first fix pays for the next.',
    gets: ['Process map of how your business runs today', 'List of bottlenecks, ranked by time and money lost', 'A step-by-step plan with quick wins first'],
    tools: ['Flowcharts', 'Google Docs', 'Loom'],
  },
  {
    slug: 'crm',
    icon: 'layout-dashboard',
    t: 'CRM setup & clean-up',
    short: 'Every lead, client and deal in one CRM your team actually uses.',
    long: 'I set up or rebuild your CRM with pipelines that match how you sell, custom fields that capture what matters, and dashboards that show where every deal stands.',
    gets: ['Pipelines and stages that match your sales process', 'Custom fields, tags and forms', 'Dashboards and team training'],
    tools: ['GoHighLevel', 'HubSpot', 'Zoho CRM', 'Pipedrive', 'Airtable'],
  },
  {
    slug: 'lead-follow-up',
    icon: 'zap',
    t: 'Lead capture & follow-up',
    short: 'Every enquiry gets a reply in seconds, until it books.',
    long: 'Forms, ads, calls and chats feed straight into your CRM. Each lead gets an instant reply, the right follow-up by SMS, WhatsApp or email, and a booking link, while your team is alerted to the best ones first.',
    gets: ['Instant reply and missed-call text-back', 'Follow-up sequences by lead source and priority', 'Booking, reminders and no-show recovery'],
    tools: ['GoHighLevel', 'Zapier', 'Make', 'n8n', 'Twilio'],
  },
  {
    slug: 'onboarding',
    icon: 'user-check',
    t: 'Client onboarding systems',
    short: 'From signed to fully set up, with no manual steps.',
    long: 'One form starts everything: the client record, shared folders, welcome email, contract, invoice and team alerts. Every client gets the same smooth start, and nothing depends on someone remembering.',
    gets: ['Intake forms that create records automatically', 'Folders, welcome emails and access sent instantly', 'Team notifications and task creation'],
    tools: ['Zapier', 'Airtable', 'Google Workspace', 'Slack', 'GoHighLevel'],
  },
  {
    slug: 'ai-agents',
    icon: 'bot',
    t: 'AI chat & voice agents',
    short: 'Answer, qualify and book around the clock.',
    long: 'AI assistants that answer questions from your own documents, qualify leads, book calls and hand over to a person when they should. On your website, SMS, WhatsApp, Telegram or the phone.',
    gets: ['Chat and voice agents trained on your business', 'Qualification and booking inside the conversation', 'Human handoff and conversation logs'],
    tools: ['Retell AI', 'Vapi', 'ElevenLabs', 'Voiceflow', 'ChatGPT', 'Claude'],
  },
  {
    slug: 'project-ops',
    icon: 'kanban',
    t: 'Project management & SOPs',
    short: 'Everyone knows who owns what and what is due.',
    long: 'Boards, automations and dashboards for projects and teams, plus SOPs and video walkthroughs so your team can run the system without me.',
    gets: ['Project boards with owners, dates and budgets', 'Automated status updates and reports', 'SOPs, flowcharts and Loom walkthroughs'],
    tools: ['Monday.com', 'ClickUp', 'Trello', 'Airtable', 'Asana'],
  },
  {
    slug: 'lead-generation',
    icon: 'target',
    t: 'Lead generation & outreach',
    short: 'A steady supply of the right prospects, without manual searching.',
    long: 'Prospect lists built from LinkedIn, Apollo, directories and social profiles, enriched, scored and pushed into your CRM or outreach tool every week.',
    gets: ['Targeted prospect lists, enriched and cleaned', 'AI lead scoring so the best leads come first', 'Outreach sequences connected to your CRM'],
    tools: ['Apollo.io', 'Clay', 'PhantomBuster', 'Apify', 'Instantly', 'Lemlist'],
  },
  {
    slug: 'finance-reporting',
    icon: 'chart-line',
    t: 'Finance & reporting automation',
    short: 'Invoices, payments and numbers in one place.',
    long: 'Invoices created and chased automatically, payments reflected in your project tools, and dashboards that show revenue, spend and pipeline without a spreadsheet marathon.',
    gets: ['Invoicing and payment follow-ups', 'Accounting synced with projects and CRM', 'Live dashboards for revenue and marketing'],
    tools: ['QuickBooks', 'Xero', 'Looker Studio', 'GA4', 'Google Ads'],
  },
  {
    slug: 'executive-assistant',
    icon: 'briefcase',
    t: 'Executive & virtual assistance',
    short: 'Your inbox, calendar and admin handled, so you can focus on clients.',
    long: 'Hands-on support for busy founders: inbox and calendar management, scheduling, travel itineraries, documents, CRM updates and follow-ups, with simple automations that take repeat tasks off your plate.',
    gets: ['Inbox, calendar and appointment management', 'Travel itineraries, documents and meeting prep', 'CRM updates, reminders and weekly task reports'],
    tools: ['Google Workspace', 'Microsoft 365', 'Calendly', 'Slack', 'Notion', 'Canva'],
  },
];

export const industries = [
  { key: 'clinic', t: 'Clinics, med spas & wellness', d: 'Missed-call text-back, booking, reminders and no-show recovery, with no medical details in messages.' },
  { key: 'coach', t: 'Coaches & consultants', d: 'Discovery-call funnels, onboarding, course access and payment-triggered memberships.' },
  { key: 'realestate', t: 'Real estate agents & brokers', d: 'Lead routing, scoring and follow-up so every buyer and seller enquiry gets a fast reply.' },
  { key: 'agency', t: 'Marketing agencies', d: 'Client onboarding, reporting dashboards and white-label GoHighLevel builds.' },
  { key: 'homeservice', t: 'Home service businesses', d: 'Instant quotes, estimate booking, reminders and review requests after every job.' },
  { key: 'finance', t: 'Finance & lending', d: 'Onboarding, loan stages, payment reminders and missing-document chasers in one workspace.' },
];

export type Case = { id: string; tag: string; client: string; t: string; problem: string; built: string[]; result: string; tone: 'brand' | 'sky' | 'default' | 'tint' };

export const cases: Case[] = [
  {
    id: 'ghl-routing',
    tag: 'GoHighLevel workflow',
    client: 'Lead follow-up by source',
    t: 'Every lead gets the follow-up that fits',
    problem: 'Leads from SEO, the website and blog posts were all getting the same generic follow-up.',
    built: ['Workflow that branches new leads by where they came from', 'Tags added automatically for each source', 'SMS follow-up, wait steps and split testing', 'Shared steps reused across branches to keep it simple'],
    result: 'Each lead gets a message that matches how they found the business, with no manual sorting.',
    tone: 'brand',
  },
  {
    id: 'airtable-inventory',
    tag: 'Airtable',
    client: 'Inventory & sales management',
    t: 'Stock, suppliers and sales in one base',
    problem: 'Products, suppliers, stock levels and sales were tracked in separate sheets that never matched.',
    built: ['Linked tables for products, suppliers, inventory, sales and orders', 'Cost, selling price and reorder levels for every product', 'Views for tracking, categories, calendar and product images', 'Totals for stock and sales value at a glance'],
    result: 'The owner sees what is in stock, what sold and who to reorder from in one place.',
    tone: 'sky',
  },
  {
    id: 'grant',
    tag: 'GoHighLevel + AI',
    client: 'IntelicoreAI, grant-funding startup (Canada)',
    t: 'Applicant to member, on one platform',
    problem: 'The team needed one system to qualify applicants, match them to grants and deliver three service tiers.',
    built: ['Website, 3-tier membership and online courses in GoHighLevel', '52-field intake form and 12-stage pipeline', 'Lead routing by source, contracts and invoices sent automatically', 'AI grant matching and document screening with n8n and the Anthropic API'],
    result: 'Every applicant moves from first visit to active client on one platform. Built over 806 hours across several rehired phases.',
    tone: 'default',
  },
  {
    id: 'onboarding',
    tag: 'Client onboarding',
    client: 'Marketing startup',
    t: 'Six manual steps became one form',
    problem: 'Every new client meant copying details, creating Drive folders, writing welcome emails and telling the team in Slack.',
    built: ['One onboarding form that triggers the whole flow', 'Airtable client record created automatically', 'Drive folder and sub-folders built and shared', 'Personal welcome email and Slack alert to the team'],
    result: 'Every client is set up the same way, right after signing up, with no manual steps.',
    tone: 'tint',
  },
  {
    id: 'chatbot',
    tag: 'AI chatbot',
    client: 'FlowLogicAI, automation agency (Canada)',
    t: 'A website that books calls without a form',
    problem: 'Visitors had to fill in a form and wait for a reply before they could talk to anyone.',
    built: ['Website built inside GoHighLevel', 'Conversation AI that qualifies each visitor', 'Discovery call booked inside the chat, with confirmations', 'Sales team alerted and contact saved to the CRM'],
    result: 'Visitors go from first chat to a booked discovery call with no waiting.',
    tone: 'default',
  },
  {
    id: 'fintech',
    tag: 'Monday.com',
    client: 'Fintech lender',
    t: 'Enquiry to repayment in one workspace',
    problem: 'Onboarding, loan applications and repayments lived in separate places, so support staff could not see the full picture.',
    built: ['4 linked boards: onboarding, loans, payments, support', 'Automations that move customers between stages', 'Reminders for missing documents', 'Dashboards for approvals and overdue payments'],
    result: 'The whole team sees each customer from enquiry to final repayment.',
    tone: 'tint',
  },
  {
    id: 'clinic',
    tag: 'Healthcare',
    client: 'Clinics & wellness practices',
    t: 'Missed-call text-back and no-show reducer',
    problem: 'Unanswered calls and forgotten appointments cost practices bookings every week.',
    built: ['Text-back within seconds when a call is missed', 'Reminders 48 hours, 24 hours and 2 hours before each visit', 'Reply to confirm or reschedule, with calendar updates', 'Staff alerts for questions and late cancellations'],
    result: 'More calls turn into bookings and fewer appointments are missed. Messages carry no medical details.',
    tone: 'default',
  },
  {
    id: 'design-firm',
    tag: 'Project operations',
    client: 'Boutique design firm',
    t: '16 live projects out of spreadsheets',
    problem: 'Projects ran across email, WhatsApp and spreadsheets, with no view of deadlines or budgets.',
    built: ['Boards by phase for interior and exterior projects', 'Sub-tasks, timelines and budget allocations', 'Automated alerts and reporting dashboards'],
    result: 'Every project, deadline and budget is visible in one place.',
    tone: 'tint',
  },
];

export const reviews = [
  { quote: 'Absolutely brilliant at GHL, automations, and voice agents, she\'s my top choice for any work I need done, as you can see by my rehires.', author: 'Repeat client', role: 'Upwork' },
  { quote: 'It is a great pleasure to work with Sofiyat, she is very attentive to details and keep me in the loop at every stage. I highly recommend her and have already hired her for another job!', author: 'Client, GoHighLevel configuration and automations', role: 'Upwork, 5.0' },
  { quote: 'Working with Sofiyat is fantastic, I highly recommend her!', author: 'Client, FlowLogic website and GHL integration', role: 'Upwork, 5.0' },
];

export const steps = [
  ['Stage 1.', 'Audit', 'A short call and a look inside your tools. I map how work moves today and where leads, clients and hours slip away.'],
  ['Stage 2.', 'Plan', 'We agree on what to fix first. You get a clear scope, timeline and price before any build starts.'],
  ['Stage 3.', 'Build', 'I build, automate and test every step with real scenarios, and keep you updated at each stage.'],
  ['Stage 4.', 'Handover', 'You get SOPs and video walkthroughs, so your team can run the system without me. Support while you settle in.'],
];

export type Tool = { name: string; icon?: string; logo?: string };

// icon = simple-icons export name. logo = file name you can drop into /public/logos to use the official logo.
export const tools: Tool[] = [
  { name: 'GoHighLevel', logo: 'gohighlevel' },
  { name: 'HubSpot', icon: 'siHubspot' },
  { name: 'Zoho CRM', icon: 'siZoho' },
  { name: 'Pipedrive', logo: 'pipedrive' },
  { name: 'Zapier', icon: 'siZapier' },
  { name: 'Make.com', icon: 'siMake' },
  { name: 'n8n', icon: 'siN8n' },
  { name: 'Airtable', icon: 'siAirtable' },
  { name: 'Monday.com', logo: 'monday' },
  { name: 'ClickUp', icon: 'siClickup' },
  { name: 'Trello', icon: 'siTrello' },
  { name: 'Slack', icon: 'siSlack' },
  { name: 'Google Docs', icon: 'siGoogledocs' },
  { name: 'Google Sheets', icon: 'siGooglesheets' },
  { name: 'Google Drive', icon: 'siGoogledrive' },
  { name: 'Microsoft Office', logo: 'microsoft-office' },
  { name: 'Google Ads', icon: 'siGoogleads' },
  { name: 'GA4', icon: 'siGoogleanalytics' },
  { name: 'Looker Studio', logo: 'looker-studio' },
  { name: 'Ahrefs', logo: 'ahrefs' },
  { name: 'ChatGPT', icon: 'siOpenai' },
  { name: 'Claude Code', icon: 'siClaude' },
  { name: 'Lovable', logo: 'lovable' },
  { name: 'Supabase', icon: 'siSupabase' },
  { name: 'Retell AI', logo: 'retell-ai' },
  { name: 'Vapi', logo: 'vapi' },
  { name: 'ElevenLabs', icon: 'siElevenlabs' },
  { name: 'Voiceflow', logo: 'voiceflow' },
  { name: 'Apollo.io', logo: 'apollo' },
  { name: 'Clay', logo: 'clay' },
  { name: 'PhantomBuster', logo: 'phantombuster' },
  { name: 'Apify', logo: 'apify' },
  { name: 'LinkedIn', icon: 'siLinkedin' },
  { name: 'Crunchbase', icon: 'siCrunchbase' },
  { name: 'Instantly', logo: 'instantly' },
  { name: 'Lemlist', logo: 'lemlist' },
  { name: 'QuickBooks', icon: 'siQuickbooks' },
  { name: 'Xero', icon: 'siXero' },
];

export const faqs = [
  ['What size of business do you work with?', 'Small and medium businesses, usually teams of 1 to 15 people: coaches, clinics, agencies, real estate teams and service businesses.'],
  ['Do I need to switch tools?', 'Usually not. I start with the tools you already pay for and connect them. If something is holding you back, I will tell you why and what it would take to change.'],
  ['How long does a project take?', 'Quick wins like lead follow-up or onboarding often go live in one to two weeks. Full CRM builds run in phases, so you see results early.'],
  ['What happens after handover?', 'You get SOPs and video walkthroughs for everything I build. I also offer ongoing support if you want someone on call.'],
  ['Which time zones do you cover?', 'I am based in Nigeria (UTC+1), with working hours that overlap US, UK and Australian mornings.'],
];
