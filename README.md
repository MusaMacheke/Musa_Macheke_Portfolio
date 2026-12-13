# Musa Macheke — Full-Stack Developer

**Product engineering · Cloud platforms · AI infrastructure**
Johannesburg, South Africa · Available immediately · On-site, hybrid, or remote

[Open the live portfolio](https://musamacheke.github.io/Musa_Macheke_Portfolio/) · [GitHub](https://github.com/MusaMacheke) · [LinkedIn](https://www.linkedin.com/in/musa-macheke-2abba2315) · [Email Musa](mailto:musamacheke.01@gmail.com)

## Profile

I’m a full-stack developer with more than four years of professional experience building and supporting software across frontend, backend, APIs, databases, and cloud infrastructure. I take scoped work from implementation through testing, review, and release, with attention to reliability, security, and clarity after deployment.

My work spans multi-tenant financial platforms, enterprise ERP modernisation, business-critical banking applications, and AI/LLM infrastructure. I build customer-facing interfaces as well as services, data models, integrations, and the delivery systems behind them. My core tools include TypeScript, Python, React/Next.js, Node.js, Java/Spring Boot, .NET, PostgreSQL, SQL Server, Azure, Docker, Kubernetes, Terraform, and Bicep.

I value thoughtful engineering practices: secure-by-design implementation, useful tests, code review, CI/CD, observability, maintainable architecture, and clear collaboration. I’m product-minded, security-conscious, and operations-aware.

## Selected project work

These case studies describe work from my professional roles. Client and employer source code is not published here. The repository and product links below are related public references maintained by their respective owners; they are not claims that I authored or maintain those repositories.

### 1. Multi-tenant banking platform

**Finserv Technologies · PostgreSQL, row-level security, TypeScript, Hono, Zod, Vitest, Docker, Azure Container Apps**

Worked on tenant isolation for a shared financial-services platform whose database had grown without consistent tenant keys or access policies. I audited the schema with a senior engineer, planned safe tenant-key backfills, added database row-level security and API checks, and tested cross-tenant access through both request and background-worker paths. The rollout was designed for a live system and completed with zero downtime and zero data incidents; cross-tenant tests became part of CI.

[view code — FinAegis Core Banking](https://github.com/FinAegis/core-banking-prototype-laravel) · [FinAegis site](https://finaegis.org/)

### 2. Enterprise LLM gateway

**Finserv Technologies · Python, TypeScript, PostgreSQL, OpenTelemetry, Kubernetes, Azure Container Apps, Terraform**

Contributed metering, configurable rate limits, quota enforcement, provider fallback, and trace instrumentation to a central model-routing gateway. A transactional outbox and idempotent processing made retries safe and prevented duplicate usage records. The routing work reduced cost per token by 32%, centralised quota management, and established one entry point for model traffic.

[view code — LiteLLM](https://github.com/BerriAI/litellm) · [LiteLLM site](https://www.litellm.ai/)

### 3. AI agents and MCP servers

**Finserv Technologies · Python, MCP, LangGraph, policy-as-code, PostgreSQL, OpenTelemetry, Azure Key Vault, Entra ID**

Built self-service APIs, MCP servers, and agents for routine platform operations such as checking platform health and requesting staging environments. Consequential actions were guarded by tool allow-lists, policy checks, human approval, and audit records that avoid retaining sensitive values. Prompt-injection tests checked that agents could not bypass policy or invoke unapproved tools. The automation reduced manual platform operations by approximately 25 hours per week.

[view code — LangGraph](https://github.com/langchain-ai/langgraph) · [LangGraph documentation](https://docs.langchain.com/oss/python/langgraph/overview)

### 4. ERP rewrite: inventory and order processing

**ERP Solutions · Java, Spring Boot, React, PostgreSQL, REST, JUnit, Jest, Docker, Azure DevOps**

Worked on a rewrite of a long-running ERP used across wholesale, distribution, retail, and manufacturing. I delivered inventory, order-processing, and reporting features while preserving business rules embedded in legacy code and support practices. Comparison tests captured undocumented behaviours; database query plans and indexing informed performance work. As part of the rewrite team, I contributed to 60+ production features, while legacy support tickets fell by roughly 55% during the migration.

[view code — ERPNext](https://github.com/frappe/erpnext) · [ERPNext site](https://frappe.io/erpnext)

### 5. Banking applications and Azure integration

**SBV Services · C#, VB.NET, .NET/ASP.NET Core, React, Angular, WCF, SQL Server, Azure, Terraform, Bicep, Docker**

Developed and supported business-critical applications for a banking client in a tightly governed environment. Work covered Web Forms, React and Angular interfaces, ASP.NET Core APIs, legacy WCF services, SQL Server data access, Azure Functions, App Service and Container Apps. I also worked with managed identities, Key Vault, infrastructure as code, CI/CD, OAuth/JWT-based authentication, and xUnit/NUnit tests. The role built a foundation in reliable delivery under security, quality, and timeline constraints.

[view code — Open Bank Project API](https://github.com/OpenBankProject/OBP-API) · [Open Bank Project](https://www.openbankproject.com/)

## Professional experience

### Full-Stack Developer — Finserv Technologies Pvt Ltd
**March 2025 – November 2026 · Platform team · Chennai, India**

Worked across a multi-tenant banking and payments platform, from Next.js product interfaces and REST APIs to PostgreSQL, background workers, and Azure delivery pipelines.

- Delivered product features through implementation, tests, review, and deployment.
- Introduced PostgreSQL row-level security, safe migrations, API checks, and cross-tenant integration tests.
- Built LLM usage metering, rate limits, safe provider fallback, and tracing; routing reduced cost per token by 32%.
- Delivered Python self-service APIs, MCP servers, and agents with policy checks, human approval, and audit trails, saving about 25 hours of manual operations weekly.
- Maintained Terraform and Bicep infrastructure and parts of the Argo CD GitOps setup for Kubernetes and Azure Container Apps.
- Restructured CI so failed integration tests block promotion; release cycles shortened from about two weeks to two days.
- Contributed testing that helped raise core-service coverage from 48% to 87%; used Vitest and Playwright for unit, integration, contract, and browser testing.
- Instrumented services with OpenTelemetry, participated in on-call, investigated incidents, supported OIDC/OAuth 2.0 and Entra ID integrations, and mentored three junior developers.

### Full-Stack Developer — ERP Solutions
**January 2023 – February 2025 · Hybrid · Germiston, South Africa**

Contributed to modernising an integrated ERP platform from a legacy stack to Java Spring Boot, React, and PostgreSQL.

- Owned inventory, order-processing, and reporting features across SQL, REST APIs, UI, testing, review, and release.
- Used legacy code, support cases, and comparison tests to preserve undocumented customer workflows during migration.
- Read query plans, tuned queries, added indexes where appropriate, and avoided N+1 ORM patterns.
- Participated in architecture discussions, sprint planning, code reviews, debugging, QA collaboration, and delivery documentation.
- Contributed to 60+ production features; support tickets fell by roughly 55% over the migration period.

### Junior / Intermediate .NET Developer — SBV Services (Pty) Ltd
**February 2021 – December 2022 · On-site banking client · Johannesburg, South Africa**

Delivered and supported front-end, back-end, and cloud-integrated applications for a banking client.

- Worked on VB.NET Web Forms, React and Angular frontends, ASP.NET Core APIs, and WCF services.
- Built and integrated Azure Functions, App Service, and Container Apps; managed identity and Key Vault supported secure access and secrets handling.
- Used ARM templates, Terraform, Bicep, Azure DevOps pipelines, and Docker for infrastructure and delivery.
- Integrated SQL Server through Entity Framework Core and LINQ, and connected internal and external services using OAuth, JWT, and IdentityServer.
- Wrote xUnit and NUnit tests, reviewed code, debugged issues across the stack, and collaborated with stakeholders on scoped delivery.

## Technical skills

| Area | Skills |
| --- | --- |
| Languages and data formats | TypeScript, JavaScript, Python, C#, Java, VB.NET, SQL, YAML, XML, HTML, CSS |
| Frontend and mobile | React, Next.js, Vite, Angular, AngularJS, Web Forms (VB.NET), PWA, React Native |
| Backend and APIs | Node.js, Hono, Zod, OpenAPI/Swagger, Java Spring Boot, Jakarta EE, .NET Core, ASP.NET Core, REST, WCF |
| Databases and data access | PostgreSQL, migrations, row-level security, query optimisation, Microsoft SQL Server, Oracle, Entity Framework Core, LINQ |
| Cloud and infrastructure | Azure, Container Apps, App Service, Azure Functions, Key Vault, Entra ID, AWS, Docker, Kubernetes, Terraform, OpenTofu, Bicep, ARM, Argo CD, GitOps |
| DevOps and delivery | Azure DevOps, GitHub Actions, Maven, Git, GitFlow, SonarQube, Jira, Nexus, container registries |
| Testing and engineering quality | Vitest, Playwright, JUnit, Jest, React Testing Library, Karma, Jasmine, xUnit, NUnit, TDD |
| AI and platform engineering | LLM model serving, LLM gateways, MCP servers, AI agents, LangGraph, vLLM, model lifecycle management, prompt-injection defence |
| Security and identity | OAuth 2.0, OIDC, JWT, IdentityServer, SSO, Key Vault/Vault, policy-as-code, POPIA-aligned practices, SBOM, signing |
| Observability and reliability | OpenTelemetry, monitoring, usage metering, cost and latency optimisation, incident response, root-cause analysis |
| Patterns and architecture | Turborepo monorepo, modular architecture, domain-driven design, transactional outbox, idempotent messaging, event-driven design |

## How I work

- **Ownership and accountability:** carry scoped work through implementation, testing, review, and release; raise risks early and follow through.
- **Communication:** align with product owners, engineers, QA, and business stakeholders; make trade-offs and constraints understandable.
- **Mentoring and pairing:** mentor junior developers, pair on difficult problems, and help teammates build context.
- **Constructive reviews:** look for correctness, maintainability, security, and useful test coverage; use feedback to improve designs.
- **Analytical problem-solving:** trace issues through telemetry, logs, data models, query plans, and reproducible tests.
- **Adaptability:** move between legacy .NET/WCF and modern React, Spring Boot, Python, cloud, and AI platform work.
- **Stakeholder collaboration:** clarify requirements and delivery decisions, including during regulated banking work and migrations.
- **Calm incident response:** investigate methodically, fix root causes, and add regression tests.

## Education

- **Diploma in Systems Development** — Boston City Campus, Johannesburg · 2020–2022.
- **National Senior Certificate** — Lekamoso Secondary School, Etwatwa · 2015–2019.

## Certifications

- Microsoft Certified: Azure Fundamentals (**AZ-900**)
- Microsoft Certified: Azure Developer Associate (**AZ-204**)
- GitHub Foundations
- HashiCorp Certified: Terraform Associate
- Professional Scrum Master I (**PSM I**)

## Additional information

- **Location:** Johannesburg, South Africa; open to opportunities in Sandton, Johannesburg, or Menlyn.
- **Work arrangement:** on-site, hybrid, or remote.
- **Availability:** immediate.
- **Other:** South African citizen; Code C1 driver’s licence and own reliable vehicle; references available on request.
- **Languages listed:** English, isiZulu, isiXhosa, Afrikaans, Sepedi, Setswana, Sesotho, Xitsonga, siSwati, Tshivenda, and isiNdebele. Fluency levels were not specified.

## About this portfolio

The live site is a React portfolio with responsive layouts and persistent light/dark themes. It presents professional experience, detailed project case studies, technical and soft skills, education, certifications, languages, and contact links.

The deployed Vite app lives in [`resume-project-demos/`](resume-project-demos/). To run it locally:

```bash
cd resume-project-demos
npm ci
npm run dev
```

Create a production build with the GitHub Pages base path:

```bash
npm run build -- --base=/Musa_Macheke_Portfolio/
```

GitHub Actions deploys the portfolio from `resume-project-demos/` when that folder changes. See [the deployment workflow](.github/workflows/deploy-portfolio.yml).
