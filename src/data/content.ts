export type ExternalLink = { href: string; label: string };

export type Role = {
    company: string;
    period: string;
    timelineTitle: string;
    timelineSummary?: string;
    meta: string;
    link?: ExternalLink;
    titles: { title: string; period?: string }[];
    summary: string;
    featured?: boolean;
};

export type Project = {
    title: string;
    tag: string;
    description: string;
    tools: string[];
    link?: ExternalLink;
    variant: 'accent' | 'light' | 'lime' | 'dark';
};

export type Article = {
    title: string;
    shortTitle: string;
    excerpt: string;
    href: string;
    year: string;
    source: string;
};

export const profile = {
    name: 'Todimu Isewon',
    role: 'Backend & Platform Engineer',
    email: 'todiwon23@gmail.com',
    location: 'Open to remote roles or relocation (EMEA, EU, US)',
    current: 'Senior Software Engineer at Flutterwave',
    github: 'https://github.com/Oluwatodimu',
    linkedin: 'https://www.linkedin.com/in/todimu-isewon/',
    medium: 'https://medium.com/@todimu_isewon',
};

export const highlights = [
    { value: '5+', label: 'years building backend and platform systems' },
    { value: 'Infra', label: 'Kafka, Terraform, AWS and GCP, run in production' },
    { value: 'IAM', label: 'Keycloak running in production at auth.todimu.net' },
    { value: 'OSS', label: 'Treblle Java SDK, published on Maven Central' },
];

export const roles: Role[] = [
    {
        company: 'Flutterwave',
        period: '2024 - now',
        timelineTitle: 'Senior Software Engineer · previously Backend Engineer II',
        timelineSummary: 'Identity platform, shared libraries, Kafka platform with Terraform',
        meta: 'May 2024 - Present · San Francisco HQ',
        link: { href: 'https://flutterwave.com', label: 'flutterwave.com' },
        titles: [
            { title: 'Senior Software Engineer', period: 'May 2026 - now' },
            { title: 'Backend Engineer II', period: 'May 2024 - Apr 2026' },
        ],
        summary:
            'Central identity platform, shared Spring Boot libraries used across teams, and the Kafka platform with Terraform-managed topics and access. Earlier, compliance systems for transaction monitoring, KYC and sanctions screening, feeding real-time decisions downstream.',
        featured: true,
    },
    {
        company: 'Fluxmap',
        period: 'Contract',
        timelineTitle: 'Senior Software Engineer (contract)',
        timelineSummary: 'Shared libraries, tracing, CI/CD, Cloud Run on Terraform',
        meta: 'Contract · Remote',
        link: { href: 'https://fluxmap.io', label: 'fluxmap.io' },
        titles: [{ title: 'Senior Software Engineer · Contract' }],
        summary:
            'Shared libraries for logging, security, database access and HTTP clients, standardising infrastructure as the platform moved from MVP to production. Also distributed tracing with leaner, quieter dashboards, fully automated CI/CD with testing, AI code reviews and CVE scanning, and Cloud Run infrastructure migrated to Terraform.',
    },
    {
        company: 'PayU',
        period: '2022 - 2024',
        timelineTitle: 'Backend Engineer',
        meta: 'Jun 2022 - May 2024 · Amsterdam HQ',
        link: { href: 'https://corporate.payu.com/', label: 'corporate.payu.com' },
        titles: [{ title: 'Backend Engineer' }],
        summary:
            'Third-party API integrations in Java and Spring Boot, the data model and pricing features of a company-wide rate service, and automated daily reconciliation. Also built CI/CD pipelines and shared on-call and SRE duties.',
    },
    {
        company: 'Stakefair',
        period: '2021 - 2022',
        timelineTitle: 'Backend Engineer',
        meta: 'Jan 2021 - Jun 2022 · Remote',
        titles: [{ title: 'Backend Engineer' }],
        summary:
            'Backend services for an online gaming platform, including moving core services like asset management and notifications to microservices. Also set up observability with OpenTelemetry, Prometheus, Loki and Grafana, and CI/CD for ECS deployments.',
    },
    {
        company: 'FinTrak Software',
        period: '2020',
        timelineTitle: 'Backend Engineer',
        meta: 'Jan 2020 - Dec 2020 · Lagos',
        titles: [{ title: 'Backend Engineer' }],
        summary: 'APIs in Java and Spring Boot for a risk-scoring platform, and the machine-learning prediction models behind it.',
    },
];

export const education = [
    { period: 'Expected Nov 2027', school: 'University of East London', degree: 'MSc Computer Science' },
    { period: '2015 - 2018', school: 'University of Ibadan', degree: 'BSc Physics, Applied and Engineering · Second Class Upper' },
];

export const aegis = {
    title: 'Aegis',
    description:
        'A multi-tenant identity & access management SaaS on Keycloak. A modular-monolith Java backend owns organisations and membership; a Kafka event-listener SPI keeps user state in sync between Keycloak and the backend without API polling. Load-tested sign-in and token flows with JMeter and tuned Keycloak caching.',
    tools: ['Keycloak', 'Java', 'Kafka', 'OAuth2 RBAC', 'JMeter'],
    link: { href: 'https://aegis-iam.com', label: 'Visit aegis-iam.com' },
};

export const keycloakLink: ExternalLink = { href: 'https://github.com/Oluwatodimu/keycloak-setup', label: 'View repository' };
export const treblleLink: ExternalLink = { href: 'https://github.com/Oluwatodimu', label: 'View on GitHub' };

export const featuredProjects: Project[] = [
    {
        title: 'Production-grade Keycloak',
        tag: 'Infrastructure · IAM',
        description:
            'Highly available Keycloak on AWS EC2 and ECS with distributed caching, load balancing and TLS, serving auth.todimu.net. Documented in a write-up series, from single node to cluster.',
        tools: ['Keycloak 26', 'AWS EC2 & ECS', 'Docker', 'TLS'],
        link: keycloakLink,
        variant: 'light',
    },
    {
        title: 'Treblle Java SDK',
        tag: 'Open source',
        description:
            'Brought the Treblle Java SDK up to date with newer Spring Boot versions and released it to Maven Central for the Java community to use.',
        tools: ['Java', 'Spring Boot', 'Maven Central'],
        link: treblleLink,
        variant: 'lime',
    },
];

export const projects: Project[] = [
    {
        title: 'Aegis',
        tag: 'Flagship · Identity SaaS',
        description:
            'Multi-tenant IAM on Keycloak with a modular-monolith Java backend, OAuth2 RBAC and Kafka-driven sync between Keycloak and the backend.',
        tools: ['Keycloak', 'Java', 'Kafka', 'JMeter'],
        link: { href: 'https://aegis-iam.com', label: 'aegis-iam.com' },
        variant: 'accent',
    },
    {
        title: 'Production-grade Keycloak',
        tag: 'Infrastructure · IAM',
        description:
            'Highly available Keycloak 26 on AWS EC2 and ECS with distributed caching, load balancing and TLS, plus a custom login theme and a Java SPI that streams auth events to Kafka.',
        tools: ['Keycloak', 'AWS ECS', 'Docker', 'Kafka'],
        link: keycloakLink,
        variant: 'light',
    },
    {
        title: 'Treblle Java SDK',
        tag: 'Open source',
        description: 'Updated for newer Spring Boot versions and released to Maven Central.',
        tools: ['Java', 'Spring Boot', 'Maven'],
        link: treblleLink,
        variant: 'lime',
    },
    {
        title: 'Predicting bottom hole pressure in oil wells',
        tag: 'Undergraduate thesis · ML',
        description:
            'Combined mathematical modelling with machine learning to predict bottom hole pressure in Nigerian oil wells from time-series production data, a cheaper alternative to traditional pressure estimation.',
        tools: ['Mathematical modelling', 'Machine learning', 'Time series'],
        variant: 'dark',
    },
    {
        title: 'SaveSpendr',
        tag: 'Microservices',
        description:
            'A microservices platform with user, merchant and wallet services, secured with Keycloak OIDC and role-based access through an API gateway.',
        tools: ['Spring Boot', 'Spring Cloud Gateway', 'MySQL'],
        link: { href: 'https://github.com/Oluwatodimu/savespendr-v2', label: 'View repository' },
        variant: 'light',
    },
    {
        title: 'Conversational SQL',
        tag: 'LLM · Data',
        description: 'Lets non-technical people query MySQL in plain English, with Gemini Pro turning questions into SQL.',
        tools: ['Python', 'Streamlit', 'Gemini Pro'],
        link: {
            href: 'https://medium.com/codex/conversational-sql-enabling-user-friendly-database-interactions-with-gemini-pro-2e26c9828723',
            label: 'Read the write-up',
        },
        variant: 'light',
    },
    {
        title: 'NUBAN classifier',
        tag: 'Classification',
        description:
            'A Spring Boot service that maps Nigerian NUBAN account numbers to their banks for better transaction routing, with a USSD use case.',
        tools: ['Java', 'Spring Boot', 'USSD'],
        link: {
            href: 'https://medium.com/stakefair/building-an-account-number-classifier-with-spring-boot-1ab56f4df333',
            label: 'Read the write-up',
        },
        variant: 'light',
    },
];

export const stack = [
    { group: 'Languages', items: ['Java', 'Go', 'Python'] },
    { group: 'Frameworks', items: ['Spring Boot', 'Spring Data JPA', 'Quarkus', 'Django'] },
    { group: 'Data & messaging', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'AWS SQS'] },
    { group: 'Identity & security', items: ['Keycloak', 'OAuth2', 'Spring Security'] },
    { group: 'Cloud & infrastructure', items: ['AWS', 'GCP', 'Docker', 'Terraform', 'GitHub Actions', 'Linux'] },
    { group: 'Observability', items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Tempo'] },
];

export type SeriesPart = { part: string; title: string; href?: string };

export const keycloakSeries: SeriesPart[] = [
    {
        part: 'Part 1 · Published',
        title: 'A production-style single-node setup with Docker, NGINX and TLS',
        href: 'https://medium.com/codex/deploying-keycloak-in-production-style-single-node-setup-with-docker-nginx-and-tls-c4375b3d255c',
    },
    { part: 'Part 2 · Coming soon', title: 'A highly available Keycloak cluster on AWS ECS' },
    { part: 'Part 3 · Planned', title: 'Running the cluster on Kubernetes' },
];

export const articles: Article[] = [
    {
        title: 'Deploying Keycloak on AWS: A Production-Style Single-Node Setup',
        shortTitle: 'Deploying Keycloak on AWS: A Production-Style Single-Node Setup',
        excerpt: 'Keycloak on AWS with Docker, NGINX as a reverse proxy, and TLS, and the reasoning behind each choice.',
        href: 'https://medium.com/codex/deploying-keycloak-in-production-style-single-node-setup-with-docker-nginx-and-tls-c4375b3d255c',
        year: '2026',
        source: 'CodeX',
    },
    {
        title: 'Conversational SQL with Gemini Pro',
        shortTitle: 'Conversational SQL: database queries in plain English with Gemini Pro',
        excerpt: 'Letting non-technical users query MySQL by turning natural language into SQL.',
        href: 'https://medium.com/codex/conversational-sql-enabling-user-friendly-database-interactions-with-gemini-pro-2e26c9828723',
        year: '2024',
        source: 'CodeX',
    },
    {
        title: 'Building an Account Number Classifier with Spring Boot',
        shortTitle: 'Building an Account Number Classifier with Spring Boot',
        excerpt: 'Classifying Nigerian NUBAN account numbers by bank, with uses in transaction routing and USSD.',
        href: 'https://medium.com/stakefair/building-an-account-number-classifier-with-spring-boot-1ab56f4df333',
        year: '2024',
        source: 'Stakefair',
    },
];
