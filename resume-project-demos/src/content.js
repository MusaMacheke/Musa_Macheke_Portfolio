export const GH = 'https://github.com/MusaMacheke';
export const portfolioUrl = 'https://musamacheke.github.io/Musa_Macheke_Portfolio/';

export const repositories = [
  { name: 'ZenGo_Wallet', type: 'MOBILE · FINTECH', desc: 'A secure, full-stack multicurrency wallet for storing, sending and receiving crypto.', tech: ['TypeScript', 'Wallet', 'Fintech'], url: GH + '/ZenGo_Wallet' },
  { name: 'Tech_Mahindra_ecommerce', type: 'MOBILE · E-COMMERCE', desc: 'An e-commerce application with dedicated customer and administrator experiences.', tech: ['Dart', 'Commerce', 'Admin'], url: GH + '/Tech_Mahindra_ecommerce' },
  { name: 'FX', type: 'MOBILE · FINANCIAL LITERACY', desc: 'A family-focused app helping children learn to earn, save and work toward goals.', tech: ['Dart', 'Learning', 'Finance'], url: GH + '/FX' },
  { name: 'HBROS-landlord-app', type: 'WEB · PROPERTY TECH', desc: 'Meter management for property owners: track usage, allocate costs and streamline operations.', tech: ['TypeScript', 'Utilities', 'SaaS'], url: GH + '/HBROS-landlord-app' },
];

export const cases = [
  {
    n: '01', title: 'Multi-tenant banking platform', client: 'Finserv Technologies Pvt Ltd',
    text: 'Tenant isolation and PostgreSQL row-level security across a shared financial-services platform.',
    context: 'The platform served multiple financial-services clients from a shared database. Early growth had left some tables without proper tenant keys, while API and database access checks were inconsistent. A client security review raised concerns about whether one tenant could ever read or alter another tenant’s records.',
    contribution: [
      'Audited the existing schema, identified tables missing tenant keys, and planned the work with a senior engineer.',
      'Designed a safe schema migration: add tenant columns, backfill them from parent records, apply NOT NULL constraints, then enable row-level security (RLS).',
      'Wrote the migration scripts and RLS policies, plus API-layer checks in TypeScript services using Hono and Zod.',
      'Built an integration-test suite that attempted cross-tenant access across endpoints, including background-worker paths that could bypass the API.',
      'Planned a zero-downtime rollout: backfill in manageable batches without locking tables, validate in staging, and deploy with no customer downtime.'
    ],
    challenge: 'The data model had grown organically; some records lacked a direct tenant key. The API and database both needed to agree on tenant context, and background workers had to obey the same boundary. The migration needed to be safe for a live system with millions of rows.',
    technologies: ['PostgreSQL', 'RLS', 'SQL migrations', 'TypeScript', 'Hono', 'Zod', 'Vitest', 'Docker', 'Azure Container Apps'],
    outcome: 'Tenant isolation was enforced at both application and database layers. Cross-tenant tests became part of CI, the platform passed a client security review that had previously raised concerns, and the rollout completed with zero downtime and zero data incidents.',
    source: 'project-1-multi-tenant-banking-platform'
  },
  {
    n: '02', title: 'Enterprise LLM gateway', client: 'Finserv Technologies Pvt Ltd',
    text: 'A central model-routing gateway with metering, configurable quotas and resilient provider fallback.',
    context: 'Internal teams were calling multiple model providers directly, with no central control over cost, quotas or availability. The platform team was building one gateway to centralise routing; I owned the metering, rate-limiting and fallback middleware.',
    contribution: [
      'Implemented token metering per client and per route, giving the team accurate usage data for dashboards and cost allocation.',
      'Added configurable rate limits and quota enforcement so teams could govern model consumption and avoid surprise overages.',
      'Built provider fallback: retry against a secondary provider when the primary fails, while keeping fallback invisible to callers.',
      'Made retries safe with a transactional outbox and idempotent message processing so a retried request cannot double-count tokens or double-charge a client.',
      'Instrumented routes with OpenTelemetry traces and connected usage tracking to cost dashboards.',
      'Contributed to the routing policy that selects which model variant handles a request.'
    ],
    challenge: 'Providers return different response shapes and may stream output. The system had to count tokens accurately, keep fallback within latency objectives, and resist abusive traffic without blocking legitimate business use.',
    technologies: ['Python', 'TypeScript', 'OpenTelemetry', 'Transactional outbox', 'Idempotent messaging', 'PostgreSQL', 'Azure Container Apps', 'Kubernetes', 'Terraform'],
    outcome: 'Informed routing reduced cost per token by 32%. Central quotas eliminated surprise overages, and the gateway became the single entry point for model traffic and the foundation for subsequent AI-agent work.',
    source: 'project-2-enterprise-llm-gateway'
  },
  {
    n: '03', title: 'AI agents & MCP servers', client: 'Finserv Technologies Pvt Ltd',
    text: 'Self-service platform automation through constrained tools, human approval and complete audit trails.',
    context: 'Platform engineers spent significant time on repetitive work such as provisioning staging environments, rotating secrets and checking platform health. The team wanted self-service automation while preserving safety, accountability and resistance to prompt injection.',
    contribution: [
      'Built self-service Python APIs and Model Context Protocol (MCP) servers that expose approved platform operations as tools.',
      'Created AI agents that can query platform health, request staging environments and rotate secrets on a user’s behalf.',
      'Placed every consequential action behind a human-approval step; recorded what the agent proposed, what the reviewer approved and what was executed.',
      'Enforced strict tool allow-lists and validated each action against policy-as-code before execution.',
      'Wrote tests that simulate prompt-injection attempts and verify that agents cannot bypass policy or call unapproved tools.',
      'Designed audit records to be useful for review without logging sensitive values.'
    ],
    challenge: 'Approval needed to be quick enough for routine engineering work yet strict enough to block unsafe actions. Agents must not be tricked into choosing a tool they should not call, and the audit trail must remain complete without retaining secrets.',
    technologies: ['Python', 'MCP', 'LangGraph', 'Policy-as-code', 'PostgreSQL', 'OpenTelemetry', 'Azure Key Vault', 'Entra ID'],
    outcome: 'The self-service tools reduced manual platform operations by approximately 25 hours per week across the team. The audit trail satisfied internal security review, and prompt-injection tests became part of the agent release checklist.',
    source: 'project-3-ai-agents-and-mcp-servers'
  },
  {
    n: '04', title: 'ERP rewrite: inventory & order processing', client: 'ERP Solutions',
    text: 'Modernising a long-running ERP platform while preserving undocumented business rules.',
    context: 'ERP Solutions was rewriting a long-standing platform used in wholesale, distribution, retail and manufacturing. The system was moving from a legacy stack to Java Spring Boot, React and PostgreSQL. The team needed to modernise without changing how customers’ established workflows behaved.',
    contribution: [
      'Owned full-stack features end to end, including inventory management screens, order-processing workflows and reporting views.',
      'Read legacy code, shadowed support tickets and wrote comparison tests to capture expected behaviour, including edge cases that were not documented.',
      'Designed PostgreSQL schemas and optimised queries for large inventory datasets; learned to read query plans, add useful indexes and avoid N+1 ORM patterns.',
      'Built REST APIs in Spring Boot and React user interfaces; wrote unit tests and took each feature through review and deployment.',
      'Participated in architecture discussions and sprint planning, reviewed peers’ code and supported junior developers.',
      'Worked with QA and product teams through the full delivery cycle, triaging defects and documenting decisions.'
    ],
    challenge: 'Years of business rules had accumulated in legacy code and support practices. The rewrite had to preserve behaviour exactly, keep new API contracts clean, and still ship useful features while the team learned and adopted the new stack.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'REST APIs', 'JUnit', 'Jest', 'React Testing Library', 'Docker', 'Azure DevOps', 'GitHub Actions', 'GitFlow'],
    outcome: 'Delivered 60+ production features as part of the rewrite team. Legacy support tickets fell by roughly 55% during the migration, and the comparison-test approach became a template for other teams on the rewrite.',
    source: 'project-4-erp-rewrite'
  },
  {
    n: '05', title: 'Banking applications & Azure integration', client: 'SBV Services · Banking client',
    text: 'Full-stack .NET delivery for business-critical banking applications in a tightly governed environment.',
    context: 'A banking client in Sandton needed .NET applications delivered and supported on-site, with strict security, reliability and delivery-timeline requirements. The work included legacy WCF services and modern APIs, as well as the Azure infrastructure that ran them.',
    contribution: [
      'Developed and maintained full-stack applications: Web Forms (VB.NET) screens, React and Angular front ends, ASP.NET Core APIs and WCF services.',
      'Built Azure Functions, App Service and Container Apps components with managed identity and Key Vault-based secrets management.',
      'Defined infrastructure as code using ARM templates, Terraform and Bicep; maintained Azure DevOps build and deployment pipelines.',
      'Integrated SQL Server through Entity Framework Core and LINQ, and connected internal and external systems through APIs.',
      'Implemented authentication using OAuth, JWT and IdentityServer; packaged and deployed applications with Docker.',
      'Wrote xUnit and NUnit tests, reviewed code, debugged issues across the stack, and collaborated with stakeholders to design and deliver features.'
    ],
    challenge: 'The environment combined strict banking security and audit requirements with legacy WCF services, modern APIs and dependencies spanning application through infrastructure. Deliveries had to meet project timelines without compromising quality.',
    technologies: ['C#', 'VB.NET', '.NET Core', 'ASP.NET Core', 'Web Forms', 'React', 'Angular', 'WCF', 'Entity Framework Core', 'LINQ', 'SQL Server', 'Azure Functions', 'App Service', 'Container Apps', 'Azure AD managed identities', 'Key Vault', 'ARM', 'Terraform', 'Bicep', 'Azure DevOps', 'Docker', 'OAuth', 'JWT', 'IdentityServer', 'xUnit', 'NUnit'],
    outcome: 'Delivered and supported business-critical banking applications with high availability. This role built the cloud, security and disciplined-delivery foundations carried into later platform work.',
    source: 'project-5-banking-application-delivery'
  }
];

export const experiences = [
  {
    role: 'Full-Stack Developer', company: 'Finserv Technologies Pvt Ltd', place: 'Chennai, India · Platform team', period: 'March 2025 – November 2026',
    overview: 'Finserv builds a multi-tenant banking and payments platform for several financial-services clients. I joined as a mid-level developer and owned a mix of product features and platform infrastructure work. My day-to-day work spans React/Next.js front ends, Node.js and Python services, PostgreSQL data modelling, and Azure deployment pipelines. I work in a Turborepo monorepo, collaborate closely with product owners and senior engineers, and participate in a weekly on-call rotation.',
    highlights: [
      ['Product engineering', 'Designed and built responsive Next.js interfaces, REST APIs, background workers and PostgreSQL schema changes from implementation through review, testing and deployment.'],
      ['Tenant isolation', 'Introduced row-level security policies on core tables, wrote migrations and API checks, and added cross-tenant integration tests. Worked with a senior engineer on a safe backfill rollout; shipped without downtime.'],
      ['LLM platform', 'Built token metering, configurable rate limits, safe provider fallback and trace instrumentation. A transactional outbox and idempotent processing made retries safe; routing reduced cost per token by 32%.'],
      ['AI automation', 'Delivered self-service Python APIs, MCP servers and agents guarded by allow-lists, policy checks, human approval and audit trails; reduced manual operations by about 25 hours per week.'],
      ['Infrastructure & delivery', 'Maintain Terraform modules and Bicep templates and own parts of the Argo CD GitOps setup for Kubernetes and Azure Container Apps. Restructured a pipeline so failing integration tests block promotion: release cycles fell from about two weeks to two days, with fewer rollback incidents.'],
      ['Testing & quality', 'Write unit, integration, contract and browser tests with Vitest and Playwright using practical TDD/specification-driven practices. Helped raise core-service test coverage from 48% to 87%. Review AI-assisted code for logic, security implications and coverage.'],
      ['Observability & support', 'Instrument services with OpenTelemetry, build usage-metering and quota-enforcement pipelines, and take part in weekly platform duty/on-call. Traced a queue consumer silently dropping messages to a misconfigured retry policy, fixed it and added a regression test.'],
      ['Security & collaboration', 'Integrate SSO through OIDC/OAuth 2.0 with Entra ID, enforce workload identity, manage secrets through Azure Key Vault, support POPIA-aligned handling and audit practices, and mentor three junior developers through reviews, pairing and documentation.']
    ],
    technologies: 'TypeScript, Python, Next.js, React, Vite, Node.js, Hono, Zod, OpenAPI, PostgreSQL (RLS and migrations), Docker, Kubernetes, Azure Container Apps, Terraform, Bicep, Argo CD, GitHub Actions, Azure DevOps, OpenTelemetry, Vitest, Playwright, Entra ID, OIDC/OAuth 2.0, Key Vault, Turborepo.'
  },
  {
    role: 'Full-Stack Developer', company: 'ERP Solutions', place: 'Germiston, South Africa · Hybrid', period: 'January 2023 – February 2025',
    overview: 'ERP Solutions builds and maintains an integrated ERP platform for wholesale, distribution, retail and manufacturing customers. During my time there, the product was undergoing a comprehensive rewrite from a legacy stack to a modern, cloud-aligned Java Spring Boot, React and PostgreSQL architecture. I was part of the rewrite delivery team and had to learn enough about the legacy system to preserve its behaviour faithfully.',
    highlights: [
      ['Feature ownership', 'Developed and maintained full-stack inventory management, order-processing and reporting features. I owned work from design through SQL, REST API, UI, unit tests, code review and production release.'],
      ['Legacy migration', 'Read legacy code, shadowed support tickets and created comparison tests so rewritten features matched old behaviour. The existing business logic included undocumented rules and edge cases that customers still depended on.'],
      ['Database & APIs', 'Wrote optimised SQL queries and well-structured REST APIs. Read query plans, added indexes where appropriate and avoided N+1 patterns in the ORM layer. Helped shape API contracts and integrate internal and external systems.'],
      ['Team delivery', 'Joined architecture discussions and sprint planning, contributed design decisions within my scope, reviewed peers’ code and supported junior developers through pull-request feedback and debugging pairs.'],
      ['Quality & operations', 'Tested with JUnit, Jest and React Testing Library; wrote documentation; collaborated across QA and product; triaged and fixed defects; contributed to Azure DevOps/GitHub Actions pipelines and Docker deployment workflows.']
    ],
    technologies: 'Java Spring Boot, React, PostgreSQL, REST APIs, Git (GitFlow), Docker, JUnit, Jest, React Testing Library, Linux CLI, Azure DevOps, GitHub Actions, OpenAPI/Swagger.',
    outcome: 'Delivered 60+ production features as part of the rewrite team. Legacy support tickets reduced by roughly 55% over the migration period. The comparison-test approach became a reusable template for other rewrite teams.'
  },
  {
    role: 'Junior / Intermediate .NET Developer', company: 'SBV Services (Pty) Ltd', place: 'Ormonde, Johannesburg · On-site for banking client', period: 'February 2021 – December 2022',
    overview: 'SBV Services is a consultancy delivering and supporting .NET applications for a banking client in Sandton. I worked on-site in a delivery team across front-end and back-end development, cloud integration and containerised delivery. This role built my foundations in C#, .NET, Azure and SQL Server, and taught me the reliability and security discipline required in a banking environment.',
    highlights: [
      ['Full-stack applications', 'Developed, enhanced and maintained Web Forms (VB.NET) screens, React and Angular front ends, ASP.NET Core APIs and WCF services, using clean and maintainable C#, VB.NET, JavaScript and CSS.'],
      ['Azure services', 'Built and integrated Azure Functions, App Service and Container Apps; secured application access with Azure AD managed identities and managed secrets using Key Vault.'],
      ['Infrastructure & CI/CD', 'Defined and managed cloud infrastructure with ARM templates, Terraform and Bicep, and configured Azure DevOps pipelines for automated builds, deployment and delivery. Packaged applications using Docker.'],
      ['Data & integrations', 'Integrated SQL Server using Entity Framework Core and LINQ, supported backend data access and processing, and connected internal/external APIs with OAuth, JWT and IdentityServer authentication.'],
      ['Quality & delivery', 'Wrote xUnit and NUnit unit tests, conducted code reviews, debugged front-end, back-end and Azure-hosted issues, and collaborated with stakeholders to design and deliver features to timeline.']
    ],
    technologies: 'C#, VB.NET, .NET Core, ASP.NET Core, Web Forms, React, Angular (AngularJS and modern Angular), JavaScript, TypeScript, HTML, CSS, jQuery, REST APIs, WCF, Entity Framework Core, LINQ, SQL Server, Azure Functions, App Service, Container Apps, Azure AD managed identities, Key Vault, ARM, Terraform, Bicep, Azure DevOps, Docker, OAuth, JWT, IdentityServer, xUnit, NUnit, Git.',
    outcome: 'Delivered and supported business-critical banking applications under strict security, quality and timeline constraints, building a disciplined foundation in reliable software delivery.'
  }
];

export const skillGroups = [
  { title: 'Languages & data formats', skills: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'VB.NET', 'SQL', 'YAML', 'XML', 'HTML', 'CSS'] },
  { title: 'Frontend & mobile', skills: ['React', 'Next.js', 'Vite', 'Angular', 'AngularJS', 'Web Forms (VB.NET)', 'PWA', 'React Native'] },
  { title: 'Backend & APIs', skills: ['Node.js', 'Hono', 'Zod', 'OpenAPI / Swagger', 'Java Spring Boot', 'Jakarta EE', '.NET Core', 'ASP.NET Core', 'REST', 'WCF'] },
  { title: 'Databases & data access', skills: ['PostgreSQL', 'Migrations', 'Row-Level Security', 'Query optimisation', 'Microsoft SQL Server', 'Oracle', 'Entity Framework Core', 'LINQ'] },
  { title: 'Cloud & infrastructure', skills: ['Azure', 'Container Apps', 'App Service', 'Azure Functions', 'Key Vault', 'Entra ID', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'OpenTofu', 'Bicep', 'ARM', 'Argo CD', 'GitOps'] },
  { title: 'DevOps & delivery', skills: ['Azure DevOps', 'GitHub Actions', 'Maven', 'Git', 'GitFlow', 'SonarQube', 'Jira', 'Nexus', 'Container registries'] },
  { title: 'Testing & engineering quality', skills: ['Vitest', 'Playwright', 'JUnit', 'Jest', 'React Testing Library', 'Karma', 'Jasmine', 'xUnit', 'NUnit', 'TDD'] },
  { title: 'AI & platform engineering', skills: ['LLM model serving', 'LLM gateways', 'MCP servers', 'AI agents', 'LangGraph', 'vLLM', 'Model lifecycle management', 'Prompt-injection defence'] },
  { title: 'Security & identity', skills: ['OAuth 2.0', 'OIDC', 'JWT', 'IdentityServer', 'SSO', 'Key Vault / Vault', 'Policy-as-code', 'POPIA-aligned practices', 'SBOM', 'Signing'] },
  { title: 'Observability & reliability', skills: ['OpenTelemetry', 'Monitoring', 'Usage metering', 'Cost and latency optimisation', 'Incident response', 'Root-cause analysis'] },
  { title: 'Patterns & architecture', skills: ['Turborepo monorepo', 'Modular architecture', 'Domain-driven design', 'Transactional outbox', 'Idempotent messaging', 'Event-driven design'] }
];

export const softSkills = [
  ['Ownership & accountability', 'Take a feature from a clear scope through implementation, tests, review and release; raise risks early and follow through on the result.'],
  ['Clear cross-functional communication', 'Work closely with product owners, senior engineers, QA, product and business stakeholders to align requirements and resolve ambiguity.'],
  ['Mentoring & pair programming', 'Mentor three junior developers, pair on complex problems and help teammates build context rather than only handing over fixes.'],
  ['Constructive code reviews', 'Review code for correctness, maintainability, security and test coverage; receive feedback and improve designs collaboratively.'],
  ['Analytical problem-solving', 'Use traces, logs, data models, query plans and reproduction tests to find root causes and validate durable fixes.'],
  ['Adaptability & continuous learning', 'Move between legacy VB.NET/WCF and modern React, Spring Boot, Python, cloud and AI platform work as project needs evolve.'],
  ['Stakeholder collaboration', 'Explain trade-offs and delivery constraints clearly, including in regulated banking work and during migration planning.'],
  ['Calm incident response', 'Participate in weekly on-call and platform duty, investigate incidents methodically and add regression tests after fixing them.']
];

export const education = [
  { title: 'Diploma in Systems Development', institution: 'Boston City Campus', place: 'Johannesburg, South Africa', period: '2020 – 2022', detail: 'Completed a Diploma in Systems Development. The resume lists the qualification, institution, location and study period; it does not include modules, marks or a dissertation title.' },
  { title: 'National Senior Certificate', institution: 'Lekamoso Secondary School', place: 'Etwatwa, South Africa', period: '2015 – 2019', detail: 'Completed secondary education and earned the National Senior Certificate. The resume does not list individual subjects or results.' }
];

export const certifications = [
  { name: 'Microsoft Certified: Azure Fundamentals', code: 'AZ-900', detail: 'Foundational knowledge of cloud concepts and Azure architecture, services, security, governance and management. It provides the vocabulary for reasoning about the Azure services used in application and platform delivery.' },
  { name: 'Microsoft Certified: Azure Developer Associate', code: 'AZ-204', detail: 'Developer-focused Azure credential covering the design, build, test and maintenance of cloud applications and services. It complements hands-on work with APIs, app hosting, identity, containers, monitoring and deployment.' },
  { name: 'GitHub Foundations', code: 'GitHub', detail: 'Foundational understanding of collaborating, contributing and working with repositories on GitHub—relevant to source control, pull requests, reviews and team delivery.' },
  { name: 'HashiCorp Certified: Terraform Associate', code: 'HashiCorp', detail: 'Foundational Infrastructure-as-Code knowledge: Terraform configuration, providers, state, modules and the plan/apply workflow used to manage cloud infrastructure consistently.' },
  { name: 'Professional Scrum Master I', code: 'PSM I', detail: 'Demonstrates knowledge of the Scrum framework and the Scrum Master accountabilities that help a team use Scrum effectively.' }
];

export const languages = ['English', 'isiZulu', 'isiXhosa', 'Afrikaans', 'Sepedi', 'Setswana', 'Sesotho', 'Xitsonga', 'siSwati', 'Tshivenda', 'isiNdebele'];


