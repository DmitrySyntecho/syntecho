export type BlogPost = {
  slug: string
  title: string
  description: string
  category: string
  image: string
  readTime: string
  publishedAt: string
  updatedAt: string
  author: string
  featured: boolean
  industry: string | null
  content: string
  relatedSlugs: string[]
}

export const categories = [
  'All Topics',
  'Business Systems',
  'AI Automation',
  'Use Cases',
  'Guides',
  'Platform Comparisons',
]

export const posts: BlogPost[] = [
  {
    slug: 'why-your-erp-implementation-is-failing',
    title: 'Why Your ERP Implementation Is Failing (And How to Fix It)',
    description:
      'The 5 most common ERP implementation mistakes and the systematic approach that prevents them.',
    category: 'Business Systems',
    image: '/images/blog/erp-implementation.jpg',
    readTime: '8 min read',
    publishedAt: 'January 15, 2026',
    updatedAt: 'January 28, 2026',
    author: 'Syntecho Engineering',
    featured: true,
    industry: 'Professional Services',
    relatedSlugs: [
      'the-hidden-cost-of-disconnected-systems',
      'business-systems-assessment-checklist',
      'odoo-vs-salesforce',
    ],
    content: `
## The Real Problem Behind Failed ERPs

Most ERP implementations don't fail because of the software. They fail because of how the project is scoped, planned, and executed. After engineering dozens of ERP rollouts across industries, we've identified the five mistakes that cause 80% of failures.

The uncomfortable truth is that many businesses treat ERP implementation like a software purchase when it's actually a business transformation project. The difference in approach determines whether you get a system that runs your business or an expensive tool nobody uses.

## Mistake #1: Skipping the Systems Audit

Before you configure a single module, you need to map every workflow, every data handoff, and every manual workaround your team currently uses. Most companies skip this step or do it superficially, which means they're building on a foundation of assumptions.

A proper systems audit takes 2-4 weeks and covers:
- Every data source and where it flows
- Manual processes that should be automated
- Integration points between existing tools
- Team-specific workflows that must be preserved
- Reporting requirements and data dependencies

Without this audit, you're guaranteed to discover critical gaps mid-implementation, which is the most expensive time to find them.

## Mistake #2: Trying to Boil the Ocean

The second-biggest killer is scope. Companies try to migrate everything at once: CRM, accounting, inventory, HR, project management, and reporting, all in a single go-live. This creates a massive blast radius where a single failure point can take down your entire operation.

**The better approach: phased rollout.** Start with your highest-pain, highest-value workflow. Get it running smoothly. Then expand. Each phase should take 4-6 weeks, not 6-12 months.

## Mistake #3: Ignoring Data Migration

Your data is the foundation of your ERP. Dirty data in means dirty data out. Yet most teams treat migration as a weekend task instead of the multi-week effort it actually requires.

Data migration needs:
- A complete inventory of source data
- Mapping rules between old and new schemas
- Cleaning and deduplication passes
- Validation scripts that verify accuracy
- Rollback procedures if something goes wrong

## Mistake #4: Under-Investing in Training

New software without new habits is just expensive shelfware. Your team needs hands-on training with their actual workflows, not generic vendor demos. Plan for at least 2 weeks of guided training per department.

## Mistake #5: No Post-Launch Support Plan

The first 90 days after go-live are when most ERPs either take root or get abandoned. You need a dedicated support plan with:
- A named point of contact for issues
- Weekly check-ins to catch problems early
- A backlog process for feature requests
- Performance monitoring and optimization

## The Syntecho Approach

We've built our ERP implementation methodology around preventing these five mistakes. Every engagement starts with a deep systems audit, follows a phased rollout plan, includes thorough data migration, invests heavily in training, and includes 90 days of post-launch support.

The result: our ERP implementations have a 95% adoption rate within 60 days, compared to the industry average of around 50%.

If you're planning an ERP implementation or recovering from a failed one, we can help. Start with a free systems assessment to understand where you stand.
`,
  },
  {
    slug: 'marketing-agency-automated-client-reporting',
    title: 'How a Marketing Agency Automated Client Reporting',
    description:
      'Case study: Replacing 15 hours of weekly manual reporting with an automated pipeline.',
    category: 'Use Cases',
    image: '/images/blog/agency-reporting.jpg',
    readTime: '5 min read',
    publishedAt: 'January 8, 2026',
    updatedAt: 'January 8, 2026',
    author: 'Syntecho Engineering',
    featured: true,
    industry: 'Marketing Agencies',
    relatedSlugs: [
      'ai-in-business-operations',
      'why-your-erp-implementation-is-failing',
      'the-hidden-cost-of-disconnected-systems',
    ],
    content: `
## The Challenge

A 35-person marketing agency was spending 15+ hours every week manually pulling data from Google Ads, Meta, HubSpot, and Google Analytics to build client reports. The process was error-prone, inconsistent, and took senior strategists away from actual strategy work.

Their reporting stack looked like this:
- Google Ads data exported to spreadsheets
- Meta Ads Manager screenshots pasted into slides
- HubSpot CRM data manually cross-referenced
- Google Analytics pulled into separate dashboards
- Everything assembled in Google Slides, client by client

## What We Built

We engineered an automated reporting pipeline that pulls data from all four platforms, normalizes it, and generates branded client reports automatically every Monday morning.

**The technical stack:**
- Custom API integration layer connecting all ad platforms
- PostgreSQL data warehouse for historical trend analysis
- Automated data normalization and QA checks
- Templated report generation with client branding
- Automated email delivery with PDF attachments

## The Architecture

The system runs on a scheduled pipeline:

1. **Data Collection (Sunday night):** Automated jobs pull the previous week's data from each platform API
2. **Normalization:** Raw data is cleaned, deduplicated, and mapped to a unified schema
3. **Analysis:** Automated calculations for WoW trends, pacing vs. goals, and anomaly detection
4. **Report Generation:** Branded PDF reports generated per client using their specific KPIs
5. **Delivery:** Reports emailed to clients and account managers Monday at 7 AM

## Results

The impact was immediate and measurable:
- **15 hours/week saved** on manual reporting
- **Zero errors** in the first 3 months (vs. ~2 corrections per week previously)
- **Faster insights:** Reports delivered Monday morning instead of Wednesday afternoon
- **Scalability:** Adding a new client takes 15 minutes of setup instead of adding another hour to the weekly reporting cycle

## Key Takeaway

Reporting automation isn't just about saving time. It's about making your data infrastructure reliable enough that your team can trust it and act on it. When strategists aren't spending half their week in spreadsheets, they can focus on the work that actually grows client accounts.
`,
  },
  {
    slug: 'business-systems-assessment-checklist',
    title: 'The Business Systems Assessment Checklist',
    description:
      'A step-by-step framework for auditing your current systems and identifying automation opportunities.',
    category: 'Guides',
    image: '/images/blog/systems-checklist.jpg',
    readTime: '12 min read',
    publishedAt: 'December 20, 2025',
    updatedAt: 'January 5, 2026',
    author: 'Syntecho Engineering',
    featured: true,
    industry: null,
    relatedSlugs: [
      'why-your-erp-implementation-is-failing',
      'the-hidden-cost-of-disconnected-systems',
      'how-to-scope-a-custom-software-project',
    ],
    content: `
## Why You Need a Systems Audit

Before you can fix your systems, you need to understand them. A systems audit maps your entire operational infrastructure: what tools you use, how data flows between them, where manual work happens, and where the bottlenecks are.

This checklist is the same framework we use at Syntecho when we start a new engagement. Work through it section by section, and by the end you'll have a clear picture of your systems landscape and a prioritized list of opportunities.

## Section 1: Tool Inventory

Start by listing every tool your business uses. Not just the big ones, but everything, including the spreadsheets, the shared drives, and the one-off scripts someone wrote three years ago.

For each tool, document:
- What it does (primary function)
- Who uses it (which teams/roles)
- What data it holds
- What it connects to (integrations)
- Monthly cost
- Contract renewal date

## Section 2: Data Flow Mapping

For each major workflow in your business, map how data moves from start to finish. Common workflows to map:
- Lead to customer (sales pipeline)
- Quote to cash (proposal through payment)
- Employee onboarding
- Customer support resolution
- Monthly financial close
- Project delivery lifecycle

For each handoff point, note:
- Is this automated or manual?
- How long does the handoff take?
- What could go wrong?
- How often does it actually go wrong?

## Section 3: Pain Point Identification

Survey your team leads with these questions:
- What takes longer than it should?
- What do you have to do twice because systems don't talk to each other?
- Where do errors happen most frequently?
- What information do you wish you could see in real time?
- If you could automate one thing, what would it be?

## Section 4: Integration Health Check

For each integration between tools:
- Is it a native integration, third-party connector (Zapier/Make), or custom?
- When was it last updated or reviewed?
- Does it handle errors gracefully?
- Is there monitoring/alerting if it fails?
- Does it sync in real time or on a schedule?

## Section 5: Automation Opportunity Scoring

For each pain point and manual process, score it on:
- **Impact (1-5):** How much time/money does this cost?
- **Feasibility (1-5):** How technically complex is the fix?
- **Risk (1-5):** What's the downside if we don't fix it?

Multiply Impact x Feasibility to get a priority score. Start with your highest-scoring items.

## Next Steps

Once you've completed this audit, you'll have everything you need to create a systems improvement roadmap. If you want help interpreting the results or building a plan, our free assessment will walk through your findings with an engineer who's done this hundreds of times.
`,
  },
  {
    slug: 'ai-in-business-operations',
    title: 'AI in Business Operations: Where to Start',
    description:
      'A practical guide to identifying where AI automation will have the highest ROI in your operations.',
    category: 'AI Automation',
    image: '/images/blog/ai-operations.jpg',
    readTime: '10 min read',
    publishedAt: 'January 22, 2026',
    updatedAt: 'February 1, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: [
      'marketing-agency-automated-client-reporting',
      'loan-origination-automation-fintech',
      'why-your-erp-implementation-is-failing',
    ],
    content: `
## Stop Chasing AI Hype. Start With Your Bottlenecks.

The conversation around AI in business has gotten noisy. Every vendor promises AI-powered everything, but most businesses don't need a chatbot or a generative AI tool. They need their existing operations to run faster, with fewer errors, and less manual work.

Here's how to identify where AI will actually help your business, and where it's just a distraction.

## The AI Readiness Framework

Before implementing any AI, answer these three questions:
1. **Do you have clean, structured data?** AI is only as good as the data it's trained on.
2. **Is this a repeatable process?** AI excels at pattern recognition in high-volume, repetitive tasks.
3. **Is a human currently the bottleneck?** If the delay is waiting for a person to review, classify, route, or approve, AI can often handle it.

## High-ROI AI Use Cases for Mid-Market

Based on our implementation experience, these are the AI applications that consistently deliver measurable ROI:

**Document Processing:** Invoices, contracts, applications. AI can extract data, classify documents, and route them to the right workflow in seconds instead of hours.

**Lead Scoring & Routing:** Instead of static rules, AI models can analyze historical conversion data to score and route leads dynamically.

**Anomaly Detection:** Financial transactions, inventory levels, system performance. AI can flag outliers faster than any manual review process.

**Customer Communication:** Not chatbots, but AI-assisted email drafting, ticket classification, and response suggestions that keep humans in the loop.

**Reporting & Insights:** Natural language queries against your data warehouse. Ask questions in plain English, get answers with charts.

## Where AI Doesn't Help (Yet)

Be skeptical of AI for:
- Complex negotiations or relationship-dependent processes
- Situations requiring deep domain expertise with limited data
- One-off creative work or highly variable processes
- Anything where explainability is legally required and the AI can't provide it

## Getting Started

Pick one high-volume, data-rich process where a human is the bottleneck. Build a proof of concept. Measure the results. If it works, expand. If it doesn't, learn why and move on.

The companies winning with AI aren't the ones deploying the most models. They're the ones deploying the right model on the right problem.
`,
  },
  {
    slug: 'loan-origination-automation-fintech',
    title: 'Loan Origination Automation for a Fintech Lender',
    description:
      'How we reduced loan processing time by 80% with AI-powered document verification.',
    category: 'Use Cases',
    image: '/images/blog/loan-automation.jpg',
    readTime: '6 min read',
    publishedAt: 'December 10, 2025',
    updatedAt: 'December 10, 2025',
    author: 'Syntecho Engineering',
    featured: false,
    industry: 'Finance',
    relatedSlugs: [
      'ai-in-business-operations',
      'marketing-agency-automated-client-reporting',
      'business-systems-assessment-checklist',
    ],
    content: `
## The Challenge

A fintech lender processing 200+ loan applications per month was bottlenecked by manual document verification. Each application required a loan officer to manually review income documents, bank statements, and identity verification, taking an average of 45 minutes per application.

## The Solution

We built an AI-powered document processing pipeline that automates the verification workflow:

1. **Document Intake:** Applicants upload documents through a secure portal
2. **AI Classification:** The system automatically identifies document types (W-2, bank statement, ID, etc.)
3. **Data Extraction:** OCR and NLP extract key fields (income, employer, account balances)
4. **Cross-Verification:** Extracted data is automatically compared against the application
5. **Risk Flagging:** Anomalies are flagged for human review instead of reviewing every document

## Technical Architecture

- Custom ML pipeline for document classification (98.5% accuracy)
- OCR engine optimized for financial documents
- Rules engine for compliance checks
- Integration with the existing loan origination system (LOS)
- Audit trail for every automated decision

## Results

- **Processing time reduced by 80%** (45 min to 9 min average)
- **Application volume capacity increased 3x** without adding staff
- **Error rate reduced by 60%** compared to manual processing
- **Compliance audit time cut in half** thanks to automated documentation

## The Human-in-the-Loop Model

The system doesn't replace loan officers. It handles the tedious verification work so officers can focus on complex cases, borrower relationships, and edge cases that require judgment. Flagged items are routed to a human queue with full context already assembled.
`,
  },
  {
    slug: 'odoo-vs-salesforce',
    title: 'Odoo vs Salesforce: Which CRM Is Right for You?',
    description:
      'An honest comparison of Odoo and Salesforce for mid-market businesses, with decision criteria.',
    category: 'Platform Comparisons',
    image: '/images/blog/odoo-vs-salesforce.jpg',
    readTime: '7 min read',
    publishedAt: 'January 3, 2026',
    updatedAt: 'January 20, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: [
      'why-your-erp-implementation-is-failing',
      'business-systems-assessment-checklist',
      'the-hidden-cost-of-disconnected-systems',
    ],
    content: `
## The Short Answer

There is no universally better CRM. The right choice depends on your business size, budget, technical capacity, and what else you need beyond CRM (ERP, inventory, HR, etc.).

Here's our honest take, based on implementing both platforms for dozens of clients.

## Salesforce: Best For

- **Enterprise-scale operations** with 100+ users
- Companies that need a massive ecosystem of third-party integrations
- Sales-driven organizations where CRM is the center of everything
- Businesses with dedicated Salesforce admins on staff
- Organizations already invested in the Salesforce ecosystem

**Salesforce strengths:** Customization depth, AppExchange ecosystem, enterprise-grade security, advanced reporting, and AI features (Einstein).

**Salesforce weaknesses:** High total cost of ownership, complexity, admin overhead, and consultant dependency.

## Odoo: Best For

- **Mid-market businesses** that need CRM + ERP in one platform
- Companies that want CRM, accounting, inventory, HR, and project management unified
- Budget-conscious organizations that want enterprise features without enterprise pricing
- Businesses that want to self-host or need data sovereignty
- Teams that prefer a single vendor over a patchwork of integrations

**Odoo strengths:** All-in-one platform, lower TCO, open-source flexibility, built-in ERP modules, and rapid deployment.

**Odoo weaknesses:** Smaller third-party ecosystem, less mature AI features, fewer enterprise-specific certifications.

## Cost Comparison

For a 50-user deployment:
- **Salesforce:** $7,500-15,000/month (licenses + add-ons + admin)
- **Odoo Enterprise:** $1,500-3,000/month (licenses + hosting)
- **Odoo Community (self-hosted):** $500-1,500/month (hosting + maintenance)

## Decision Framework

Choose Salesforce if:
- CRM is your primary need and you'll integrate other tools around it
- You have budget for ongoing admin and customization
- Your industry has Salesforce-specific compliance tools you need

Choose Odoo if:
- You need CRM + ERP + other business modules in one system
- Total cost of ownership is a key factor
- You want more control over your data and deployment

## Our Recommendation

For most mid-market businesses we work with, Odoo provides better value because it eliminates the integration tax of connecting multiple best-of-breed tools. But if your sales process is highly complex and CRM-centric, Salesforce's depth is hard to beat.

Either way, the implementation matters more than the platform choice. A well-implemented Odoo will outperform a poorly implemented Salesforce every time.
`,
  },
  {
    slug: 'how-to-scope-a-custom-software-project',
    title: 'How to Scope a Custom Software Project',
    description:
      'What to prepare, what questions to ask, and how to evaluate proposals from development firms.',
    category: 'Guides',
    image: '/images/blog/scope-project.jpg',
    readTime: '15 min read',
    publishedAt: 'November 28, 2025',
    updatedAt: 'December 15, 2025',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: [
      'business-systems-assessment-checklist',
      'why-your-erp-implementation-is-failing',
      'the-hidden-cost-of-disconnected-systems',
    ],
    content: `
## Before You Talk to Any Developer

The biggest factor in a successful custom software project isn't the technology or the developer. It's the clarity of the scope. Vague requirements lead to blown budgets, missed deadlines, and software that doesn't solve the actual problem.

Here's what to prepare before your first conversation with a development firm.

## Step 1: Define the Problem, Not the Solution

Don't start with "I need an app that does X." Start with "My team spends 10 hours a week manually doing Y, and it costs us Z."

The problem statement should include:
- What's happening now (the current process)
- What's wrong with it (pain points, costs, risks)
- What success looks like (measurable outcomes)

## Step 2: Map Your Current Workflow

Document the exact steps your team takes today, including the workarounds. This is critical context that helps developers understand what the software actually needs to do.

Include:
- Who does what, and in what order
- What tools/systems are involved at each step
- Where data enters, moves, and exits
- Where errors or delays typically occur

## Step 3: Identify Must-Haves vs. Nice-to-Haves

Every feature you add increases scope, cost, and timeline. Be ruthless about prioritization:
- **Must-have:** Without this, the software doesn't solve the core problem
- **Nice-to-have:** Improves the experience but isn't critical for launch
- **Future phase:** Important but can wait for version 2

## Step 4: Evaluate Proposals

When comparing proposals from development firms, look for:
- **Specificity:** Does the proposal reference your actual workflows and problems?
- **Phasing:** Is there a clear plan for delivering value incrementally?
- **Team:** Who will actually build this? What's their relevant experience?
- **Communication:** How will you stay informed? What are the check-in cadences?
- **Post-launch:** What happens after the software ships?

Red flags:
- Fixed-price quotes without a discovery phase
- No mention of testing or QA
- Vague timelines ("6-12 months")
- No discussion of data migration or integration

## Step 5: Plan for Success After Launch

Software isn't done when it ships. Plan for:
- User training and onboarding
- Bug fixes and iterations in the first 90 days
- Monitoring and performance optimization
- A roadmap for future enhancements
`,
  },
  {
    slug: 'the-hidden-cost-of-disconnected-systems',
    title: 'The Hidden Cost of Disconnected Systems',
    description:
      'Quantifying the time, money, and opportunity cost of running your business on disconnected tools.',
    category: 'Business Systems',
    image: '/images/blog/disconnected-systems.jpg',
    readTime: '6 min read',
    publishedAt: 'December 1, 2025',
    updatedAt: 'December 18, 2025',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: [
      'why-your-erp-implementation-is-failing',
      'business-systems-assessment-checklist',
      'ai-in-business-operations',
    ],
    content: `
## The Tax You're Paying Without Realizing It

Every time an employee copies data from one system to another, manually updates a spreadsheet, or emails a colleague asking "is this the latest version?", your business is paying an invisible tax. We call it the disconnection tax, and for most mid-market companies, it's far larger than they realize.

## Calculating the Real Cost

Here's a framework for quantifying what disconnected systems are costing you:

**Direct time cost:** Count the hours per week each team member spends on manual data entry, cross-referencing, and report assembly. Multiply by their hourly cost. For a 50-person company, this is typically $5,000-15,000/month.

**Error cost:** Track how often manual processes produce errors (duplicate records, wrong numbers, missed follow-ups). Estimate the cost of each error in terms of rework, customer impact, and missed revenue.

**Opportunity cost:** What could your team accomplish if they weren't doing manual data work? More client calls, faster response times, better analysis, proactive outreach instead of reactive firefighting.

**Tool redundancy:** How many tools are you paying for that overlap in functionality because none of them do everything you need?

## Common Disconnection Patterns

- CRM doesn't sync with billing, so invoices are created manually
- Project management and time tracking are in different tools, so utilization is guesswork
- Marketing data lives in one platform, sales data in another, no unified view of the customer journey
- Support tickets aren't linked to customer accounts, so agents lack context
- Financial data requires manual export and assembly for monthly reporting

## The Compounding Effect

Disconnected systems don't just cost you today. They prevent you from scaling efficiently. Every new hire inherits the same manual processes. Every new client adds more manual work. The disconnection tax scales linearly with your growth, which means it gets worse, not better, as you succeed.

## The Fix: Connected Systems Architecture

The solution isn't buying more tools. It's connecting the ones you have (or replacing them with an integrated platform). A connected systems architecture means:
- Data flows automatically between tools
- A single source of truth for every entity (customers, projects, invoices)
- Real-time dashboards instead of weekly report assembly
- Automated workflows instead of manual handoffs
- Error prevention instead of error correction

## Getting Started

The first step is understanding what you're currently paying. Use our Business Systems Assessment Checklist to map your current state, then talk to us about what a connected architecture would look like for your business.
`,
  },
  {
    slug: 'field-to-office-automation-general-contractor',
    title: 'Field-to-Office Automation for a General Contractor',
    description:
      'Connecting crews, job sites, and the back office with a custom job management platform.',
    category: 'Use Cases',
    image: '/images/blog/construction-automation.jpg',
    readTime: '5 min read',
    publishedAt: 'November 15, 2025',
    updatedAt: 'November 15, 2025',
    author: 'Syntecho Engineering',
    featured: false,
    industry: 'Construction',
    relatedSlugs: [
      'the-hidden-cost-of-disconnected-systems',
      'ai-in-business-operations',
      'business-systems-assessment-checklist',
    ],
    content: `
## The Challenge

A general contractor running 15-20 active jobs was drowning in disconnected systems. Crews used paper forms in the field. The office used QuickBooks and spreadsheets. Communication happened over text messages and phone calls. Nothing was connected, and the owner was spending evenings manually reconciling everything.

## What We Built

A custom job management platform that connects field operations to back-office systems:

**Field App (Mobile-First):**
- Digital daily logs with photo attachments
- Time tracking with GPS verification
- Material and equipment tracking
- Safety checklists and incident reports
- Change order requests with instant notifications

**Office Dashboard:**
- Real-time job status across all active projects
- Budget vs. actual tracking updated daily
- Automated invoice generation from completed milestones
- Subcontractor management and payment tracking
- Integration with QuickBooks for accounting

## The Data Flow

1. Crew lead logs hours and materials on mobile app each day
2. Data syncs to the central database in real time
3. Project managers see updated budgets and timelines on the dashboard
4. Completed milestones automatically trigger invoice drafts
5. Approved invoices push to QuickBooks
6. Owner sees a real-time P&L by job, by week, by crew

## Results

- **Eliminated 2 hours/day** of manual data entry for the office team
- **Real-time budget visibility** instead of end-of-month surprises
- **Invoice cycle reduced from 2 weeks to 2 days**
- **Change order disputes dropped by 90%** thanks to documented, timestamped records
- **Crew accountability improved** with digital logs replacing paper forms

## Key Takeaway

Construction companies don't need enterprise software designed for Fortune 500 firms. They need simple, mobile-first tools that connect the field to the office without adding complexity to the crew's day. The best technology for construction is the technology your team will actually use.
`,
  },
  {
    slug: 'what-is-custom-software',
    title: 'What Is Custom Software Development? A Complete Guide',
    description: 'Understand when custom software makes sense, how it differs from platforms, and what to expect from the development process.',
    category: 'Guides',
    image: '/images/blog/custom-software-guide.jpg',
    readTime: '10 min read',
    publishedAt: 'February 1, 2026',
    updatedAt: 'February 1, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: ['custom-vs-saas', 'choosing-software-partner'],
    content: `
## What Is Custom Software?

Custom software is an application built specifically for your business, your workflows, and your competitive needs. Unlike off-the-shelf platforms that fit hundreds of different companies, custom software fits exactly one: yours.

## Custom vs. Off-the-Shelf vs. Customized Platforms

**Off-the-Shelf Software (Salesforce, QuickBooks, HubSpot):**
- Designed for general use cases across multiple industries
- You adapt your business to fit the software
- Lower upfront cost, faster to implement
- Limited flexibility - you're constrained by what the vendor allows
- Per-user licensing fees
- Vendor controls roadmap and pricing

**Customized Platforms (Salesforce + plugins):**
- Start with a platform and modify it for your needs
- Expensive modifications that are hard to maintain
- Still constrained by platform limitations
- Complex upgrades and maintenance dependencies
- More expensive than off-the-shelf, less flexible than custom

**Custom Software (Built for your business):**
- Built from scratch for your exact workflows
- You own the code, the data, and the roadmap
- Full flexibility - no vendor constraints
- Scales with your business without licensing costs
- One-time development cost + maintenance
- Your competitive advantage

## When Should You Choose Custom Development?

Choose custom software when:
- Your competitive advantage depends on unique processes or workflows
- Generic software requires expensive or painful workarounds
- Your scaling plans don't fit existing platforms
- You need tight integrations with your entire tech stack
- You want to avoid per-user licensing fees

Stick with platforms when:
- Your needs are standard across your industry
- You want to focus on business instead of technology
- Speed to market is critical
- You have limited technical resources
- Your workflows change frequently

## The Custom Software Development Process

Most custom software projects follow this pattern:

**1. Discovery & Requirements (2-4 weeks)**
- Deep dive into your current processes
- Identify automation opportunities
- Define success metrics
- Create technical requirements document

**2. Design & Architecture (2-4 weeks)**
- System architecture design
- Data model design
- Security and scalability planning
- Review and approval before building

**3. Development (Varies)**
- Bi-weekly sprints with working demos
- Your feedback shapes each sprint
- Continuous testing and optimization
- Early delivery of critical features

**4. Quality Assurance (2-4 weeks)**
- Comprehensive testing
- Performance optimization
- Security scanning
- Real-world usage testing

**5. Deployment & Support (1-2 weeks)**
- Staged production rollout
- User training and documentation
- 24/7 monitoring
- Post-launch support period

## How Much Does Custom Software Cost?

Typical custom software projects range from $50,000 to $500,000+, depending on:
- Complexity of your workflows
- Number of integrations required
- Team size and locations
- Scalability requirements
- Timeline constraints

Most projects provide clear ROI within 12-24 months through:
- Eliminated manual processes (time savings)
- Better data visibility (improved decisions)
- Reduced licensing costs
- Faster business operations
- Competitive advantages

## Key Takeaway

Custom software isn't for everyone, but it's the right choice when your business is complex enough that generic software becomes more expensive and limiting than building the exact system you need. The best software is software that was built specifically for how you work.
`,
  },
  {
    slug: 'custom-software-development-costs',
    title: 'Custom Software Development Costs: What to Expect in 2026',
    description: 'Understand software development pricing, what drives costs, and how to get accurate estimates.',
    category: 'Guides',
    image: '/images/blog/software-costs.jpg',
    readTime: '8 min read',
    publishedAt: 'February 3, 2026',
    updatedAt: 'February 3, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: ['what-is-custom-software', 'choosing-software-partner'],
    content: `
## Custom Software Development Pricing Models

There are three common pricing models for custom software:

**Fixed-Price Projects**
- Best for: Well-defined scope, clear requirements
- Typical Range: $50K-$300K
- Timeline: 8-20 weeks
- Risk: Vendor absorbs scope uncertainty
- Advantage: Budget certainty

**Time & Materials**
- Best for: Evolving requirements, exploratory projects
- Typical Cost: $8K-$15K per week for a team
- Duration: Project-dependent
- Risk: Costs can grow if requirements expand
- Advantage: Flexibility to adjust scope

**Dedicated Team Retainers**
- Best for: Ongoing support and feature development
- Monthly Cost: $15K-$40K depending on team
- Duration: Month-to-month or annually
- Risk: Open-ended costs if projects expand
- Advantage: Predictable monthly budget

## What Drives Software Development Costs?

**1. Complexity (40% of cost variance)**
- Simple CRUD app: $30K-$50K
- Medium-complexity system: $100K-$250K
- Enterprise system with AI: $300K-$1M+

**2. Team Location (30% of cost variance)**
- San Francisco/NYC: $150K-$200K/person/year = $12K-$17K/week
- Midwest/Remote USA: $80K-$120K/person/year = $6K-$10K/week
- Offshore: $30K-$60K/person/year = $2K-$5K/week

**3. Timeline Pressure (20% of cost variance)**
- Normal pace (8-week projects): Base rate
- Accelerated (4-week projects): 20-30% premium
- Emergency (2-week projects): 50%+ premium

**4. Team Composition (10% of cost variance)**
- Solo developer: Cheaper, slower, higher risk
- Balanced team (eng + QA + PM): Standard
- Specialists (AI/ML, DevOps): Premium rates

## How to Get Accurate Estimates

**1. Be Specific About Requirements**
The more detailed your requirements, the more accurate the estimate. Vague requirements lead to high-ball estimates with built-in contingency.

**2. Prioritize Features**
List features in priority order. If scope expands, you know what to cut or defer.

**3. Understand Integrations**
- Integrating with 1 third-party API: $5K-$10K
- Integrating with 3-5 APIs: $15K-$25K
- Building a complex integration hub: $50K+

**4. Ask About Unknowns**
Estimates should identify areas of uncertainty and how they'll be priced if they change.

## Cost-Saving Strategies

1. **Phased Delivery:** Build core features first, add enhancements later (saves 20-30% upfront)
2. **Reusable Components:** Use existing libraries and frameworks (saves 15-20%)
3. **Clear Requirements:** Reduce estimation contingency by being specific (saves 10-15%)
4. **Realistic Timeline:** Allow normal pace rather than emergency (saves 20-30%)
5. **Leverage Open Source:** Use proven frameworks instead of building everything (saves 30-40%)

## Is It Worth It?

Calculate ROI before building:
- Savings from eliminated manual processes
- Improved decision quality from better data
- Reduced licensing and outsourcing costs
- Speed-to-market competitive advantage
- Historical examples from your industry

Most custom software pays for itself within 12-24 months.
`,
  },
  {
    slug: 'choosing-software-partner',
    title: 'How to Choose a Software Development Partner: 10 Critical Questions',
    description: 'Essential questions and red flags to evaluate before hiring a development firm.',
    category: 'Guides',
    image: '/images/blog/choosing-partner.jpg',
    readTime: '7 min read',
    publishedAt: 'February 5, 2026',
    updatedAt: 'February 5, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: ['what-is-custom-software', 'custom-software-development-costs'],
    content: `
## 10 Critical Questions to Ask

**1. Do you have experience in my industry?**
- Industry experience matters for understanding workflows and compliance
- Red flag: "We build everything, all industries equally"

**2. How do you handle scope changes?**
- Listen for: Clear process for evaluating new requirements
- Red flag: "We'll just add it" or "That wasn't in scope"

**3. What's your process for handling requirements?**
- You want: Written requirements document, stakeholder sign-off, test cases
- Red flag: "We figure it out as we go"

**4. Do you use agile/sprints or waterfall?**
- Agile is better for most modern projects (bi-weekly demos, feedback cycles)
- Red flag: 6+ month projects with no intermediate deliverables

**5. What's your team structure for my project?**
- You want: Named project lead, QA person, ongoing availability
- Red flag: "We'll figure out who after you sign"

**6. How do you ensure code quality?**
- You want: Automated testing, code review, security scanning
- Red flag: "Our developers are careful"

**7. What happens after launch?**
- You want: 30+ days post-launch support, retainer options, ongoing relationship
- Red flag: "We're done when we deploy"

**8. Can you show me similar projects you've completed?**
- Review their portfolio - ask for references
- Red flag: No portfolio, no references, no case studies

**9. How do you price? Fixed, T&M, or retainer?**
- Understand the model before committing
- Red flag: Refuses to give estimates or ranges

**10. What if there's a crisis?**
- You want: Named escalation path, SLA commitments, on-call support
- Red flag: "We'll help if we have time"

## Red Flags to Avoid

- No clear process or methodology
- Refuses to show past work or references
- Pushes hard for long-term contracts upfront
- Doesn't ask detailed questions about your business
- Promises impossibly fast timelines
- Cheap pricing with vague deliverables
- No communication plan or project tracking
- All decisions made by one person

## Green Flags to Look For

- Asks deep questions about your business and workflows
- Shows past work with detailed case studies
- Clear communication plan and project management system
- Experienced team with clear roles
- Willing to start with discovery phase
- References from similar industry/project types
- Transparent pricing and timeline
- Post-launch support included
- Uses modern technology and practices

## How to Evaluate Multiple Firms

Do discovery sessions with 2-3 firms. Look for:
- Which one asks the best questions about your business?
- Which one understands your challenges the deepest?
- Which team would you want to work with for 6+ months?
- Which has the most relevant experience?
- Which gives the clearest, most honest estimates?

Price should be one factor, but not the deciding one. The cheapest firm often becomes the most expensive when the project fails.
`,
  },
  {
    slug: 'ai-in-business-operations',
    title: 'AI in Business Operations: Real Use Cases Beyond Chatbots',
    description: 'How companies are using AI for forecasting, automation, and operational intelligence.',
    category: 'AI Automation',
    image: '/images/blog/ai-operations.jpg',
    readTime: '9 min read',
    publishedAt: 'February 7, 2026',
    updatedAt: 'February 7, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: ['marketing-agency-automated-client-reporting', 'construction-job-management'],
    content: `
## The AI Opportunity

Most AI discussions focus on chatbots and content generation. But the real value for businesses is in operational AI: automating decisions, forecasting outcomes, and improving efficiency.

## Five Operational AI Use Cases

### 1. Demand Forecasting
**The Problem:** Most companies use guesswork or simple spreadsheet extrapolation for demand planning.

**The AI Solution:** ML models that learn from historical patterns, seasonal trends, competitor actions, and market signals to predict demand 4-12 weeks out.

**The Business Impact:**
- 25-40% reduction in excess inventory
- 15-20% improvement in fulfillment rates
- Better cash flow from fewer write-offs

**Implementation:** 6-8 weeks, requires historical sales data + external market data feeds.

### 2. Predictive Maintenance
**The Problem:** Equipment fails unexpectedly, causing production shutdowns and expensive emergency repairs.

**The AI Solution:** Models that analyze sensor data (temperature, vibration, runtime) to predict equipment failure 1-4 weeks in advance.

**The Business Impact:**
- 30-50% reduction in emergency repairs
- 20-30% extension in equipment lifespan
- Scheduled maintenance replaces reactive firefighting

**Implementation:** 8-12 weeks, requires IoT sensors on critical equipment.

### 3. Intelligent Routing & Dispatch
**The Problem:** Logistics companies dispatch vehicles inefficiently, leading to high fuel costs and missed delivery windows.

**The AI Solution:** Models that optimize routes based on real-time traffic, delivery priorities, vehicle capacity, and driver availability.

**The Business Impact:**
- 15-25% reduction in fuel costs
- 10-15% improvement in on-time delivery
- Better utilization of fleet capacity

**Implementation:** 6-10 weeks, integrates with GPS and dispatch systems.

### 4. Customer Churn Prediction
**The Problem:** You lose customers without warning. By the time you notice, they're gone.

**The AI Solution:** Models that identify at-risk customers based on usage patterns, support tickets, payment history, and engagement signals.

**The Business Impact:**
- Early warning system for at-risk accounts
- Targeted retention campaigns
- 5-15% improvement in customer retention

**Implementation:** 4-6 weeks with your CRM data.

### 5. Anomaly Detection
**The Problem:** Fraud, operational issues, or system failures hide in data until damage is done.

**The AI Solution:** Models that identify unusual patterns in transactions, system behavior, or operational metrics.

**The Business Impact:**
- Real-time fraud detection (75%+ catch rate)
- Early warning for system failures
- Automatic alerts to operations teams

**Implementation:** 4-8 weeks, integrates with existing systems.

## Why Most AI Projects Fail

1. **Solving the wrong problem:** Companies build AI for AI's sake instead of solving real business problems
2. **Poor data quality:** Garbage data in = garbage predictions out
3. **Unrealistic expectations:** AI isn't magic; accuracy is typically 75-85%, not 100%
4. **No feedback loop:** Models degrade over time if not monitored and retrained
5. **Organizational friction:** No clear owner or process for acting on predictions

## The Right Way to Implement Operational AI

**Phase 1: Problem Definition (1-2 weeks)**
- Identify the business problem clearly
- Define success metrics
- Assess data availability and quality

**Phase 2: Data Assessment (2-4 weeks)**
- Inventory available data
- Determine data quality issues
- Identify gaps

**Phase 3: Model Development (4-8 weeks)**
- Build prototype models
- Test accuracy in non-production
- Iterate based on results

**Phase 4: Integration (2-4 weeks)**
- Integrate model into operational systems
- Set up monitoring and alerting
- Create action workflows

**Phase 5: Monitoring & Improvement (Ongoing)**
- Monitor model accuracy over time
- Retrain with new data quarterly
- Iterate based on business feedback

## The Bottom Line

AI for business operations isn't about replacing humans - it's about giving them better information and automating routine decisions. The companies winning with AI are those using it to solve specific, measurable business problems with clear ROI.
`,
  },
  {
    slug: 'odoo-vs-netsuite',
    title: 'Odoo vs NetSuite: Which ERP Is Right for Your Business?',
    description: 'Detailed comparison of these two leading ERPs to help you choose the right platform.',
    category: 'Platform Comparisons',
    image: '/images/blog/odoo-netsuite.jpg',
    readTime: '10 min read',
    publishedAt: 'February 9, 2026',
    updatedAt: 'February 9, 2026',
    author: 'Syntecho Engineering',
    featured: true,
    industry: null,
    relatedSlugs: ['odoo-vs-sap', 'custom-vs-saas'],
    content: `
## At a Glance

| Dimension | Odoo | NetSuite |
|-----------|------|----------|
| **Cost** | $25-100/month per user | $999-2000/month base + $99-499/user |
| **Implementation** | 3-6 months typical | 6-12 months typical |
| **Best For** | Growing mid-market | Larger enterprises |
| **Scalability** | Startups to $100M+ | $50M to $1B+ |
| **Customization** | Highly customizable | Limited customization |
| **Cloud** | Cloud and on-premise | Cloud only |

## Odoo: The Open-Source Challenger

**What It Is:**
Odoo is an open-source ERP built on Python. You can use the cloud version or deploy it yourself on your infrastructure.

**Strengths:**
- Significantly lower cost ($2K-$10K/month for 50 users vs $75K-$100K for NetSuite)
- Faster implementation (3-6 months vs 6-12+ months)
- Highly customizable - you own the code
- Strong in manufacturing, ecommerce, and services
- Modular - buy only what you need
- Active developer community

**Weaknesses:**
- Requires technical expertise to customize effectively
- Smaller ecosystem of add-ons compared to NetSuite
- Can require custom development for complex requirements
- Less mature in advanced analytics/BI

**Best For:**
- Growing mid-market companies ($5M-$100M revenue)
- Companies with custom workflows
- Tech-savvy organizations
- Companies wanting to avoid long implementations

## NetSuite: The Enterprise Standard

**What It Is:**
NetSuite is Oracle-owned cloud ERP designed for larger enterprises with complex requirements.

**Strengths:**
- Highly proven enterprise platform
- Strong financial management and multi-subsidiary capabilities
- Extensive ecosystem of partners and add-ons
- Advanced reporting and analytics
- Better for companies with complex supply chains

**Weaknesses:**
- Very high cost ($75K-$250K+/year typical)
- Long implementation (9-18 months)
- Limited customization ability - you fit into NetSuite
- Steep learning curve
- Vendor lock-in

**Best For:**
- Larger enterprises ($100M+ revenue)
- Companies with standard processes
- Organizations with dedicated IT teams
- Companies already in Oracle ecosystem

## Quick Decision Matrix

**Choose Odoo if:**
- Your budget is under $20K/month
- You want implementation in <6 months
- Your workflows are non-standard
- You want customization flexibility
- You're a growing company

**Choose NetSuite if:**
- Your budget is $75K+/month
- You need 12+ month implementation
- Your processes are standard
- You need enterprise-grade reporting
- You're an established larger company

## Total Cost of Ownership (5-Year)

**Odoo Scenario: Mid-market manufacturing company, 50 users**
- Software licenses: $120K
- Implementation: $200K
- Customization: $100K
- Annual support/maintenance: $80K
- **5-Year Total: ~$700K**

**NetSuite Scenario: Similar company**
- Software licenses: $400K
- Implementation: $500K
- Customization: $200K
- Annual support/maintenance: $100K
- **5-Year Total: ~$1.7M**

## The Verdict

For most mid-market companies, Odoo offers better value, faster time to value, and more flexibility. NetSuite makes sense for large enterprises with complex requirements and large budgets.

The best approach: do a proper requirements assessment and get proposals from both. See which aligns better with your timeline, budget, and technical capabilities.
`,
  },
  {
    slug: 'odoo-vs-sap',
    title: 'Odoo vs SAP: Can Open-Source Replace Enterprise ERP?',
    description: 'Comparing the open-source challenger to the enterprise ERP giant.',
    category: 'Platform Comparisons',
    image: '/images/blog/odoo-sap.jpg',
    readTime: '9 min read',
    publishedAt: 'February 11, 2026',
    updatedAt: 'February 11, 2026',
    author: 'Syntecho Engineering',
    featured: false,
    industry: null,
    relatedSlugs: ['odoo-vs-netsuite', 'custom-vs-saas'],
    content: `
## Quick Comparison

| Dimension | Odoo | SAP |
|-----------|------|-----|
| **Cost** | $25-100/month per user | $3,000-10,000/month per user |
| **Implementation** | 3-6 months | 12-24+ months |
| **Typical Cost** | $100K-$500K | $2M-$10M+ |
| **Best For** | Mid-market growth | Large enterprises |
| **Customization** | Highly customizable | Limited customization |

## The Real Story

Odoo can replace SAP for many companies, but not all. Here's when to consider each.

### Odoo Can Replace SAP If You Have:

1. **Standard processes:** Your operations fit into standard ERP workflows
2. **Limited geographic complexity:** <10 operating entities/countries
3. **Budget constraints:** You need to implement in <6 months
4. **Customization needs:** You want to adapt the system to your workflows
5. **Flexibility:** You don't need features in Year 1; you can build them in Year 3

### Stay With SAP (Or Other Enterprise ERPs) If You Have:

1. **Extreme complexity:** 50+ legal entities, complex transfer pricing, multi-currency challenges
2. **Industry-specific requirements:** Pharmaceuticals, chemicals, utilities with specialized functions
3. **Regulatory demands:** Heavy audit trails, compliance reporting, security requirements
4. **Legacy system dependencies:** Your data architecture is bound to SAP
5. **Budget:** You have $5M+ to spend on implementation

## The Migration Path

Some companies successfully migrate from SAP to Odoo, but it's only realistic if:

1. You're willing to simplify processes (stop doing things SAP did)
2. You have 12-18 months for the transition
3. You're prepared to build custom integrations for SAP-dependent workflows
4. Your team is technical enough to manage Odoo customization

## The Hybrid Approach

For large enterprises, the best approach is often:
- Odoo for: Core operations (CRM, inventory, manufacturing)
- Specialized tools for: Advanced analytics, compliance-heavy financial reporting, legacy integrations

This gives you the benefits of open-source agility without losing enterprise capabilities.

## Bottom Line

Odoo is genuinely competitive with SAP for mid-market companies. The choice comes down to complexity, customization needs, and budget. For companies with <$100M revenue and standard processes, Odoo often delivers better value and faster implementation. For enterprise complexity, SAP's specialization and ecosystem advantage justify the cost.
`,
  },
  {
    slug: 'custom-vs-saas',
    title: 'Custom Software vs SaaS: Build vs Buy Decision Framework',
    description: 'How to decide whether to build custom software or buy a SaaS platform.',
    category: 'Platform Comparisons',
    image: '/images/blog/build-vs-buy.jpg',
    readTime: '8 min read',
    publishedAt: 'February 13, 2026',
    updatedAt: 'February 13, 2026',
    author: 'Syntecho Engineering',
    featured: true,
    industry: null,
    relatedSlugs: ['what-is-custom-software', 'custom-software-development-costs'],
    content: `
## The Core Trade-off

**Build (Custom Software):**
- Higher upfront cost ($100K-$500K)
- 3-6 month implementation
- Fits your workflows exactly
- You control the roadmap
- No recurring licensing

**Buy (SaaS):**
- Lower upfront cost ($0-$50K)
- 2-4 week implementation
- Fits 80% of your needs
- Vendor controls roadmap
- Monthly/annual subscription fees

## Decision Framework

### Choose Build If:

1. **Competitive Advantage:** Your process gives you market differentiation
   - Example: Netflix's recommendation algorithm, Amazon's fulfillment logistics
   - Counter-example: Email is commoditized - SaaS makes sense

2. **Scale Changes Economics:** You're so large that platform licensing costs exceed build costs
   - Platform cost: 500 users × $100/month = $50K/month = $600K/year
   - Build once: $300K development + $30K/year maintenance = $60K/year

3. **Process Uniqueness:** Your workflows are genuinely unique to your business
   - Don't confuse "different" with "unique" - most businesses have common workflows

4. **Integration Complexity:** You need to deeply integrate with 10+ systems
   - Building custom integrations often costs more than custom software itself

5. **Longevity:** Your timeline is 5+ years and your needs will evolve significantly
   - Short-term projects favor SaaS; long-term strategic systems favor custom

### Choose Buy If:

1. **Standard Process:** Your needs match what the SaaS product was designed for
   - CRM, email, accounting, HR - all commoditized, buy SaaS
   - Unique manufacturing workflows - might need custom

2. **Speed Matters:** You need to be operational in 2-4 weeks
   - No custom software gets to production that fast
   - SaaS implementations are always faster

3. **No IT Budget:** You don't have internal technical resources
   - Custom software requires ongoing engineering investment
   - SaaS requires only business process expertise

4. **Feature Velocity:** You need new features constantly
   - SaaS platforms release new features monthly
   - Custom software requires engineering sprints to add features

5. **Short Payback Period:** You need ROI within 6-12 months
   - SaaS ROI starts immediately
   - Custom software needs 12-24 months to break even

## Hybrid Approach (Most Common)

Most mature companies use both:

- **SaaS for:** CRM (Salesforce), email (Gmail), accounting (QuickBooks), HR (BambooHR)
- **Custom for:** Your unique competitive advantage, integration hub, proprietary workflows

## The Decision Matrix

Create a simple scoring system:

| Factor | Weight | SaaS Score | Custom Score |
|--------|--------|-----------|--------------|
| Speed to deploy | 20% | 9 | 3 |
| Cost (1-year) | 20% | 8 | 4 |
| Fits 80%+ needs | 20% | 8 | 9 |
| Competitive advantage | 20% | 3 | 9 |
| Integration needs | 20% | 4 | 8 |
| **Total** | | **32/50** | **33/50** |

Score each dimension 0-10 (SaaS friendly vs Custom friendly). Custom scores in competitive advantage, integration, and long-term flexibility. SaaS scores on speed and cost.

## Red Flags for Each

**Don't Build Custom If:**
- Your process is standard in your industry
- You don't have engineering talent
- Your timeline is <3 months
- You want new features monthly from a vendor
- Your competitive advantage is elsewhere

**Don't Buy SaaS If:**
- You need significant customization
- Vendor roadmap doesn't match your needs
- Long-term licensing costs exceed build costs
- You need deep integration with other systems
- Your differentiator is your software

## Bottom Line

Most companies are better off buying SaaS for their core business processes (CRM, HCM, accounting) and building custom software for their competitive advantage (operations, integrations, analytics). The key is clarity: what's strategic and what's commodity?
`,
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return post.relatedSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter(Boolean) as BlogPost[]
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === 'All Topics') return posts
  return posts.filter((p) => p.category === category)
}

export function getFeaturedPosts(): BlogPost[] {
  return posts.filter((p) => p.featured)
}
