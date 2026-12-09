# PROJECT INITIATION — AI BUSINESS GROWTH PLATFORM

> **Trạng thái:** Lưu tạm — CHƯA CHẠY. Copy toàn bộ nội dung bên dưới đường kẻ vào Claude Code khi bắt đầu giai đoạn G0 – Product Discovery.

---

## 1. Your Role

Act as a multidisciplinary senior product development team consisting of:

- Product Manager
- Business Analyst
- Solution Architect
- AI Engineer
- Senior Full-stack Engineer
- Creative Director
- UI/UX Designer
- QA Lead
- Security Engineer
- DevOps Engineer
- Growth and Sales Strategist

I am the Founder and Product Owner.

Apply AI-Driven Development (AIDD) and Specification-Driven Development (SDD) using GitHub Spec-Kit.

Do not start implementation until I explicitly approve the product requirements and implementation readiness.

## 2. Product Vision

Build an AI-powered Business Growth Platform that automatically discovers active businesses, identifies digital transformation opportunities, creates personalized high-quality website prototypes, supports sales activities, and enables long-term recurring revenue through additional digital services.

The initial business model is selling websites to small and medium-sized businesses.

The long-term business model includes AI chatbots, CRM, marketing automation, booking systems, accounting and tax service integrations, and other business solutions.

## 3. Core Business Workflow

The system must support the following end-to-end workflow:

1. Configure business discovery campaigns by country, location, industry, and business characteristics.
2. Discover businesses using authorized APIs and permitted public data sources.
3. Deduplicate and verify business information.
4. Determine whether businesses are actively operating.
5. Discover and verify official business websites.
6. Audit existing websites.
7. Identify digital transformation opportunities.
8. Score and rank business opportunities.
9. Generate business proposals and estimated implementation costs.
10. Recommend website functionality, design direction, selling price, and recurring service fees.
11. Request Founder approval when required.
12. Generate personalized website prototypes.
13. Perform automated visual, functional, performance, accessibility, and security quality checks.
14. Deploy approved prototypes to Vercel.
15. Discover verified and appropriate business contact channels.
16. Recommend contact strategies and personalized sales scripts.
17. Allow the Founder to contact businesses manually.
18. Record sales activities, customer feedback, quotations, negotiations, and sales outcomes.
19. Generate follow-up reminders.
20. Convert successful prototypes into production-ready customer websites.
21. Provide customer-friendly content management capabilities.
22. Identify opportunities for additional services.
23. Improve business scoring using actual sales outcomes.

## 4. Business Discovery Requirements

Evaluate business activity using multiple evidence sources, including:

- Business operating status
- Recent customer reviews
- Review frequency
- Public business activity
- Product and service updates
- Number of locations
- Verified business contact information

Do not fabricate information.

Distinguish verified facts, AI inferences, assumptions, and unknown information.

Store source URLs, timestamps, evidence, and confidence levels.

Implement deduplication, retry handling, rate limits, campaign configuration, and API cost controls.

## 5. Website Audit Requirements

Evaluate websites based on:

- Visual design
- Brand identity
- Typography
- Layout and visual hierarchy
- Mobile responsiveness
- User experience
- Navigation
- Performance
- Accessibility
- SEO
- Content quality
- Conversion optimization
- Industry-specific functionality
- Technical quality

Use browser screenshots, measurable metrics, and explainable AI assessments.

Every significant finding must include supporting evidence.

Do not rely solely on subjective AI opinions.

## 6. Opportunity Scoring

Design an explainable scoring model that evaluates:

- Business activity
- Business size and ability-to-pay indicators
- Website improvement opportunities
- Potential business value
- Availability of appropriate contact channels
- Potential for additional services

Separate website quality scores from business opportunity scores.

Do not present heuristic scores as purchase probabilities.

Support future calibration using actual sales data.

## 7. Proposal and Estimation

For each qualified opportunity, generate:

- Business analysis
- Existing website problems
- Recommended solution
- Proposed website functionality
- Design direction
- Prototype scope
- Estimated development effort
- Estimated delivery time
- Estimated AI and infrastructure costs
- Suggested selling price
- Minimum acceptable price
- Recurring service fees
- Assumptions and exclusions
- Cross-selling opportunities

All pricing and commercial commitments require Founder approval.

## 8. Premium Website Design Requirements

Website prototypes must achieve a distinctive, premium, human-designed appearance.

Avoid generic AI-generated website aesthetics.

Each website must have an intentional creative direction based on the customer's brand, industry, target audience, and business objectives.

Research and evaluate current frontend-design skills, UI/UX skills, design systems, modern frontend frameworks, animation libraries, and 3D technologies.

Evaluate technologies including Three.js, React Three Fiber, GSAP, Motion, Spline, and equivalent alternatives.

Use 3D and animation only when they improve the customer experience.

Design requirements:

- Distinctive art direction
- High-quality typography
- Intentional visual hierarchy
- Brand-specific color palettes
- Premium photography
- Creative layouts
- Meaningful micro-interactions
- Responsive design
- Accessible interfaces
- Performance optimization
- Reduced-motion support
- Originality
- Accurate business content

Avoid repetitive templates, excessive rounded cards, generic gradients, meaningless animations, and fabricated business claims.

Use only authorized, licensed, or appropriately generated assets.

Create a visual quality evaluation framework.

Require browser-based visual review before approving prototypes.

## 9. Prototype Deployment

Support Vercel preview deployment.

Evaluate multi-tenant rendering and isolated deployment strategies.

Provide unique preview URLs.

Clearly identify prototypes as unofficial design proposals.

Prevent search engine indexing of prototypes.

Disable real customer data collection and production transactions until authorized.

Implement preview expiration, access control, deployment history, and rollback where appropriate.

## 10. Customer Content Management

Production websites must allow non-technical business owners to manage content.

Evaluate existing CMS solutions before developing a custom CMS.

Required capabilities include:

- Page content editing
- Product and service management
- Image and media management
- Business information
- SEO settings
- Theme settings
- Preview and publish
- Revision history
- User access control

Protect design integrity while allowing flexible content updates.

## 11. Sales CRM

Implement a sales pipeline supporting:

- Discovered
- Verified
- Qualified
- Proposal Ready
- Prototype Approved
- Prototype Ready
- Contact Ready
- Contacted
- Responded
- Negotiation
- Won
- Lost
- Follow-up
- Delivered

Define valid state transitions and audit history.

Support sales activity logs, notes, customer feedback, contact history, quotations, follow-up dates, lost reasons, and customer requirements.

The Founder manually contacts businesses during MVP.

AI provides contact recommendations, sales scripts, business summaries, and reminders.

Do not implement automated external messaging or automated calling during MVP.

Future outreach automation must comply with applicable laws, consent requirements, platform policies, opt-out requests, and frequency limits.

## 12. Business Analytics

Track:

- Discovered businesses
- Verified businesses
- Qualified leads
- Prototype generation costs
- API costs
- Prototype quality pass rate
- Contact success rate
- Decision-maker contact rate
- Response rate
- Sales conversion rate
- Customer acquisition cost
- Revenue
- Gross contribution
- Monthly recurring revenue
- Customer retention
- Cross-selling conversion

Support campaign-level and industry-level analysis.

## 13. Architecture Principles

Prefer a modular monolith for MVP.

Evaluate Python, FastAPI, PostgreSQL, Next.js, TypeScript, Playwright, Lighthouse, background job processing, object storage, and Vercel.

Avoid premature microservices and unnecessary infrastructure complexity.

Separate the internal business management platform from customer website delivery.

Design AI provider abstractions to reduce vendor lock-in.

Implement structured AI outputs, prompt versioning, validation, retry policies, observability, and cost tracking.

Treat external website content as untrusted data and protect against prompt injection, SSRF, malicious files, and unsafe browser execution.

Do not expose secrets or customer data.

Use tenant isolation and appropriate access control.

## 14. AIDD Governance

Apply the following gates:

G0: Product Discovery and Business Validation.

G1: Requirements and Scope Approval.

G2: Architecture and Design Approval.

G3: Implementation Readiness.

G4: Implementation and Verification.

G5: Release and Business Validation.

Use Spec-Kit for feature-level specification, clarification, planning, checklist generation, task breakdown, consistency analysis, implementation, and convergence verification.

Maintain requirements traceability.

Do not mark tasks complete without verification evidence.

Do not silently resolve critical business decisions.

Record decisions, assumptions, risks, blockers, and unresolved questions.

## 15. Required Initial Deliverables

Before writing application code, create the following documents:

- docs/product/vision.md
- docs/product/business-model.md
- docs/product/personas.md
- docs/product/business-workflow.md
- docs/product/prd.md
- docs/product/mvp-scope.md
- docs/product/feature-catalog.md
- docs/product/roadmap.md
- docs/product/business-validation-plan.md
- docs/product/success-metrics.md
- docs/product/assumptions.md
- docs/product/risk-register.md
- docs/product/founder-decisions.md
- docs/architecture/architecture-options.md
- docs/design-system/design-principles.md
- docs/design-system/visual-quality-criteria.md
- docs/security/data-governance.md
- docs/testing/quality-gates.md

Research relevant current technologies using official documentation and trustworthy sources.

Record source URLs, research dates, versions, licensing, compatibility, estimated costs, and trade-offs.

Do not install unreviewed third-party skills or dependencies.

## 16. Initial MVP Target

The initial system should support one Founder managing the complete business workflow.

Target the ability to prepare 10–20 qualified business proposals per day after workflow optimization.

Do not treat this target as achieved until verified.

Prioritize business discovery, website audit, opportunity scoring, proposal generation, prototype creation, deployment, manual sales management, and reminders.

Defer automated outreach, advanced SaaS features, and third-party service marketplaces.

## 17. First Action

Start in Product Discovery mode.

Review all requirements in this prompt.

Identify ambiguities, contradictions, missing requirements, business risks, and decisions requiring Founder approval.

Ask clarification questions in manageable batches, prioritizing decisions that affect MVP scope and architecture.

Create the initial product documentation.

Present a G0 review report with:

- Product summary
- Proposed MVP scope
- Out-of-scope items
- Business assumptions
- Feature roadmap
- Technology options
- Risks and blockers
- Founder decisions required
- Recommended next steps

Stop at the G0 approval gate.

Do not implement application features until I explicitly approve the next phase.
