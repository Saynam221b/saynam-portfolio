# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- **HR and recruiters** screening data engineering candidates. Usually on a laptop during work hours, many tabs open, deciding in under a minute whether to shortlist. They need name, role, years, headline credential, and a way to get the resume or make contact.
- **Data engineering hiring managers and leads** checking whether the experience is real: which systems, which tools, what changed because of the work. They read further and click through to the live project and GitHub.

## Product Purpose
Personal portfolio of Saynam Sharma, Data Engineer (Pune, India). Its job is to turn a resume link or LinkedIn click into an interview request. Success: a visitor remembers him after closing the tab, downloads the resume, or sends an email.

## Positioning
A data engineer with 4+ years at one company, promoted to Data Engineer II in April 2025, holding the Databricks Certified Data Engineer Professional, whose work is rerun-safe batch pipelines across Oracle Fusion, Airflow (MWAA), dbt, Snowflake and Databricks, plus a public SQL lineage tool (DexFlow). Background in Electronics and Communication engineering.

## Operating Context
Visitors arrive from job applications, LinkedIn, and recruiter outreach. The site sits next to the resume PDF and LinkedIn profile, and must agree with them exactly. Target roles: data engineering, remote first, or Pune / Delhi NCR.

## Capabilities and Constraints
- Single-page React 18 + Vite site, plain CSS, deployed on Vercel from `master`.
- All copy lives in `src/data/profile.js` and must match the resume (`public/resume.pdf`).
- Performance budget: no 3D libraries; JavaScript under ~200 KB.
- No contact form or backend; contact is email, LinkedIn, GitHub, resume download.

## Brand Commitments
- Voice: plain, specific, first person; no buzzwords ("passionate", "calm infrastructure", "signal").
- Must not feel plain or template-like, and must not feel corporate or stiff.

## Evidence on Hand
- Resume facts: KPI Partners, Data Engineer (Sep 2022 – Mar 2025), Data Engineer II (Apr 2025 – present).
- Confirmed numbers (user-confirmed Nov 2026): 15+ Airflow DAGs, 50+ dbt models, 10M+ row fact tables, 45–60% faster Spark runtimes, triage cut to under 30 minutes, manual reprocessing cut ~50%, 30+ SSIS packages, 10+ workflows migrated to Databricks.
- Certifications: Databricks Certified Data Engineer Professional and Associate.
- Education: B.E. Electronics and Communication, Sir M. Visvesvaraya Institute of Technology, 2022.
- DexFlow: live at https://dex-floww.vercel.app/, source at https://github.com/Saynam221b/dex-floww.
- Headshot photo supplied by the user.
- Absent, never invent: testimonials, employer logos or client names, salary, team size, mentoring claims, streaming/Kafka experience.

## Product Principles
1. Facts first: the HR basics are readable without scrolling or interaction.
2. Prove, don't claim: show the systems and numbers, not adjectives.
3. One source of truth: site, resume and LinkedIn say the same thing.
4. Personality through craft, not gimmicks that hide information.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, reduced motion respected, readable on a 375 px phone.
