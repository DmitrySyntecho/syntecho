# Syntecho SEO Standards & Guidelines

## Title Tag Rules (50-60 characters)

### Core Services
- Pattern: "[Service] | [Benefit] | Syntheco"
- Example: "Custom Software Development | Build Your Exact Solution | Syntheco"
- Rules: Keyword first, benefit-driven, company name at end, never exceed 60 chars

### Specialized Services  
- Pattern: "[Service] | [Keyword Variant] | Syntheco"
- Example: "Software Development Consulting | Tech Strategy & CTO Services | Syntheco"
- Rules: Include secondary keyword, benefit-oriented, company named

### Industry Pages
- Pattern: "[Industry] Software Development | [Business Value] | Syntheco"
- Example: "Healthcare Software Development | HIPAA-Compliant Systems | Syntheco"
- Rules: Industry + benefit, compliance/specialty where applicable

### Resource/Educational Pages
- Pattern: "[Topic] | [Format/Value] | Syntheco"
- Example: "What Is Custom Software Development? | Guide | Syntheco"
- Rules: Question format for guides, informational clarity

---

## Meta Description Rules (150-160 characters)

### Core Services
- Include: what you do + who it's for + CTA
- Example: "Professional custom software development services. Web apps, SaaS platforms, internal tools for growing businesses. Get a free assessment today."

### Industry Pages
- Include: industry + pain points + solution + CTA
- Example: "Healthcare software development for hospitals and medical groups. HIPAA-compliant systems, patient portals, clinical workflows. Learn how we help."

### Resource Pages
- Include: topic + what they'll learn + benefit + CTA
- Example: "Learn how to choose the right software development partner. Evaluation guide, red flags, case studies, and FAQs. Free guide inside."

---

## H1 Guidelines (One Per Page)

### Rule: Single H1 matching page intent
- **Service pages**: "Custom Software Development Services"
- **Industry pages**: "[Industry] Software Development"
- **Resource guides**: "What Is Custom Software Development?" or "How to [Action]"
- **Never** include company name in H1
- **Always** support search intent (what user is looking for)

---

## H2/H3 Hierarchy

### Structure Rules
1. H1 (page title) - appears once at top
2. H2s (3-5 main sections) - semantic, clear topic headers
3. H3s (supporting subsections) - break down H2 topics
4. **Never skip heading levels** (no H1 → H3)
5. **Never use more than 2 H3s under one H2**

### Service Page Example
```
H1: Custom Software Development Services
  H2: Why Custom Software Matters
  H2: The Problem with Generic Tools
  H2: What We Build
    H3: Web Applications
    H3: SaaS Platforms
  H2: Our Process
  H2: FAQ
```

### Industry Page Example
```
H1: Healthcare Software Development
  H2: Healthcare's Biggest Challenges
    H3: Patient Data Management
    H3: Workflow Inefficiencies
  H2: How Syntecho Helps
  H2: What We Build
  H2: Common Workflows We Design
  H2: FAQ
```

---

## Keyword Placement Strategy

### Primary Keywords
- Place in: H1, first H2, early paragraph (first 100 words), at least once more in body
- Frequency: 2-3 times total (not stuffing)
- Variations: Use natural variations (synonyms, long-tail)

### Secondary Keywords  
- Place in: Later H2s, body sections
- Frequency: 1-2 times
- Variations: Related terms, user intent variations

### Long-Tail Keywords
- Natural integration in body content
- Support primary keyword intent
- Include 3-4 throughout page

### Example for "Custom Software Development Services"
- Primary: "custom software development services" (H1, first paragraph, one body section)
- Secondary: "custom software development company", "bespoke software", "custom app development"
- Long-tail: "custom software for healthcare", "custom software vs outsourcing", "how to choose custom software"

---

## Image Alt Text Rules

### Format: [Descriptive] + [Keyword if Natural]
✅ Good: "Team meeting about custom software requirements" (descriptive, includes context)
✅ Good: "Healthcare portal showing patient data dashboard" (specific, supports content)
❌ Bad: "custom software development" (keyword-stuffed, not descriptive)
❌ Bad: "image" (no value)

### Guidelines
1. **Describe what user sees** (not just keywords)
2. **Include keyword only if natural** (don't force it)
3. **Be specific** (not generic descriptions)
4. **16-125 characters** (sweet spot for accessibility)
5. **One image alt per concept** (don't repeat same alt 5 times)

### Examples
- "Syntecho team reviewing software architecture diagram" (not: "custom software development")
- "Odoo ERP dashboard showing real-time inventory" (not: "odoo erp")
- "Healthcare workflow before and after optimization" (contextual + beneficial)

---

## Internal Linking Architecture

### Related Services Block (Required on service pages)
- 3-5 related services
- Link to service detail pages
- Contextual anchor text (service name, not "click here")
- Positioned before CTA section

### Related Industries Block (Required on industry pages)
- 2-3 related industries + services
- Cross-link between industry/service pages
- Contextual, not keyword-stuffed

### Related Resources Block (Required on educational pages)
- 2-4 related guides + services
- Link educational → educational (resources page mentions other resources)
- Then link educational → commercial (guide links to service pages)

### Cross-Linking Strategy
```
Service → Industry (relevant industry using this service)
Service → Resource (related guides/comparisons)
Industry → Service (services used in this industry)
Industry → Resource (industry-specific guides)
Resource → Service (commercial intent pages)
Resource → Resource (related educational content)
```

### Anchor Text Rules
- **Never**: "click here", "link", "more"
- **Always**: Descriptive anchor text (exact or close match to H1 of target page)
- **Example**: Link says "Custom Application Development" linking to /services/custom-application-development

---

## Breadcrumb Navigation

### Structure: Homepage > Category > Page
- Example: Home > Services > Custom Software Development Services
- Markup: Use schema.org BreadcrumbList
- Mobile: Collapsible on small screens
- SEO: Helps crawlability + user navigation

---

## Content Length Guidelines

### Service Pages: 2500-3500 words
- Sections: Problem, Solution, What We Build, Process, Outcomes, FAQ
- Depth: Comprehensive, detailed, operator-focused
- Internal links: 3-5 contextual + related services block

### Industry Pages: 2000-3000 words
- Sections: Industry challenges, Solutions, What We Build, Workflows, AI Opportunities, Process, Outcomes, FAQ
- Depth: Industry-specific, operational context
- Internal links: 3-5 contextual + related services block

### Educational/Resource Pages: 1500-2500 words
- Guides: Comprehensive but scannable
- Comparisons: Balanced, detailed comparison + guidance
- Internal links: 4-6 strategic (guides → services)

### Minimum Rule: Never publish pages under 1000 words (thin content)

---

## Metadata Component Usage

```
export const metadata: Metadata = {
  title: "[SEO Title - 50-60 chars]",
  description: "[Meta Description - 150-160 chars]",
  keywords: ["keyword1", "keyword2", "keyword3"],
  openGraph: {
    title: "[Title]",
    description: "[Description]",
    type: "website",
    url: "https://syntheco.dev/path",
  },
  twitter: {
    card: "summary_large_image",
    title: "[Title]",
    description: "[Description]",
  },
  alternates: {
    canonical: "https://syntheco.dev/path",
  },
}
```

---

## Page Type Templates

### Service Page SEO Template
```
Title: [Service] | [Benefit] | Syntheco
Meta: [What] + [Who] + [CTA]
H1: [Service Name]
H2s: Why It Matters | Problem | Solution | What We Build | Process | FAQ
Keywords: 3 variations minimum
Internal Links: 3-5 contextual + Related Services block
Alt Text: Descriptive + keyword-natural
Word Count: 2500+ words
Breadcrumb: Home > Services > [Service]
```

### Industry Page SEO Template
```
Title: [Industry] Software Development | [Specialty] | Syntheco
Meta: [Industry] + [Pain] + [Solution] + [CTA]
H1: [Industry] Software Development
H2s: Challenges | How We Help | What We Build | Workflows | Process | FAQ
Keywords: Industry + vertical-specific keywords
Internal Links: 3-5 contextual + Related Services block
Alt Text: Industry-specific + contextual
Word Count: 2000+ words
Breadcrumb: Home > Industries > [Industry]
```

### Resource Page SEO Template
```
Title: [Topic] | [Format] | Syntheco
Meta: [Topic] + [Value] + [CTA]
H1: What Is [Topic]? OR How to [Action]
H2s: Definition/Overview | Benefits | Process | Comparisons | FAQ
Keywords: Informational intent + long-tail
Internal Links: 4-6 strategic (to service pages)
Alt Text: Explanatory + supporting content
Word Count: 1500+ words
Breadcrumb: Home > Resources > [Topic]
```

---

## Canonical URL Rules
- Always set (for pagination, variations, duplicate content)
- Point to primary version (not self-referential on unique pages)
- Use HTTPS and full domain

---

## Structured Data (Schema.org)

### Required on all pages
- BreadcrumbList (breadcrumbs)
- Organization (footer, company info)
- Service (on service pages)

### Recommended on pages
- LocalBusiness (if location-based)
- FAQPage (on pages with FAQs)

---

## Checking Your Work Before Publishing

**Title**: ✅ 50-60 chars, keyword-natural, company name included
**Meta**: ✅ 150-160 chars, benefit-driven, includes CTA
**H1**: ✅ Single, matches search intent, keyword-aligned
**H2/H3**: ✅ Semantic hierarchy, no skipped levels
**Content**: ✅ 2000+ words, operator-focused, substantial value
**Keywords**: ✅ 3+ variations naturally integrated
**Images**: ✅ All have descriptive alt text
**Internal Links**: ✅ Related Services block + 3-5 contextual links
**Breadcrumbs**: ✅ Proper structure with schema markup
**CTA**: ✅ Clear, professional, conversion-focused
**Mobile**: ✅ Responsive, readable, navigable

If all checkboxes pass, page is ready to publish.
