// Everything the site says lives here. Keep it in sync with the resume PDF in /public.
// Numbers like 15+ DAGs, 50+ models, 10M+ rows, 30+ packages are estimates — confirm them (and the resume) before interviews.

export const person = {
  name: 'Saynam Sharma',
  role: 'Data Engineer',
  location: 'Pune, India',
  email: 'saynam1101@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saynam-sharma',
  github: 'https://github.com/Saynam221b',
  resume: '/resume.pdf',
  intro:
    'I build batch data pipelines on Databricks, Airflow, dbt and Snowflake, designed so any run can be repeated or backfilled without breaking reports.',
  availability: 'Open to data engineering roles, remote or in Pune / Delhi NCR.',
  facts: [
    '4+ years at KPI Partners',
    'Databricks Certified Data Engineer Professional',
    'Spark jobs 45–60% faster after tuning',
  ],
};

// The two pipelines shown in the hero. Each step is clickable and explains what I did there.
export const pipelines = [
  {
    id: 'snowflake',
    name: 'Oracle Fusion to Snowflake',
    steps: [
      { id: 'fusion', label: 'Oracle Fusion', note: 'Source ERP. BI report extracts across several business domains.' },
      { id: 's3', label: 'S3 landing', note: 'Raw extracts land in S3 first, so any day can be reloaded from source.' },
      { id: 'airflow', label: 'Airflow (MWAA)', note: '15+ DAGs. Every load is incremental and safe to rerun, backfill or partly reprocess.' },
      { id: 'dbt', label: 'dbt models', note: '50+ fact and dimension models with tests, audit columns and schema-drift handling.' },
      { id: 'snowflake', label: 'Snowflake', note: 'Reporting layer. Audit tables and query monitoring cut failure triage from hours to under 30 minutes.' },
    ],
  },
  {
    id: 'lakehouse',
    name: 'Databricks lakehouse',
    steps: [
      { id: 'dbcs', label: 'DBCS history', note: 'Years of historical data, merged with incoming Oracle Fusion loads.' },
      { id: 'pyspark', label: 'PySpark jobs', note: 'Redesigned partitioning, removed shuffles and tuned clusters: runtimes dropped 45–60%.' },
      { id: 'merge', label: 'Delta MERGE', note: 'Handles late-arriving data, duplicates, malformed records and schema changes.' },
      { id: 'facts', label: 'Fact tables', note: 'Fact tables of 10M+ rows, deduplicated with window functions.' },
    ],
  },
];

export const experience = {
  company: 'KPI Partners',
  where: 'Pune, India (remote)',
  roles: [
    { title: 'Data Engineer II', dates: 'Apr 2025 – present' },
    { title: 'Data Engineer', dates: 'Sep 2022 – Mar 2025' },
  ],
  projects: [
    {
      name: 'Oracle Fusion to Snowflake ETL platform',
      stack: ['Airflow (MWAA)', 'S3', 'dbt', 'Snowflake', 'Python', 'SQL'],
      points: [
        'Built an Airflow and dbt platform that lands Oracle Fusion extracts in S3 and loads them into Snowflake, delivering 50+ fact and dimension models for enterprise reporting.',
        'Designed incremental, idempotent loads so any of 15+ DAGs can be rerun, backfilled or partly reprocessed without duplicating or corrupting production data.',
        'Added dbt tests, audit columns and schema-drift handling that stop bad source data before it reaches reports.',
        'Built logging, audit tables and Snowflake query monitoring that cut failure triage from hours to under 30 minutes.',
      ],
    },
    {
      name: 'Databricks lakehouse pipelines',
      stack: ['Databricks', 'PySpark', 'Spark SQL', 'Delta Lake'],
      points: [
        'Cut pipeline runtimes by 45–60% by redesigning partitioning, removing unnecessary shuffles and tuning cluster configs.',
        'Built PySpark and Spark SQL pipelines that merge historical DBCS data with incremental Oracle Fusion loads into fact tables of 10M+ rows.',
        'Used Delta Lake MERGE to handle late-arriving data, duplicates, malformed records and schema changes.',
        'Stabilized flaky production jobs with error handling and rerun-safe recovery, cutting manual reprocessing by about half.',
      ],
    },
    {
      name: 'Clinical trials data platform',
      stack: ['SSIS', 'SQL Server', 'Databricks'],
      points: [
        'Maintained 30+ SSIS packages and SQL Server stored procedures moving clinical trial data across EDC, CTMS, Payments and OPRA systems.',
        'Resolved source-to-target mapping and data quality issues across all four source systems.',
        'Migrated 10+ legacy SSIS workflows to Databricks in the move from on-prem SQL Server to a cloud lakehouse.',
      ],
    },
  ],
};

export const project = {
  name: 'DexFlow',
  summary: 'Paste a SQL query and see which tables feed which, as an interactive lineage graph.',
  points: [
    'Parses complex SQL into a table dependency graph, laid out with Dagre and React Flow.',
    'Explains the query step by step, with optional LLM help through Groq.',
    'Share a query by URL, or export the graph as PNG or SVG.',
  ],
  stack: ['React', 'React Flow', 'node-sql-parser', 'Groq'],
  live: 'https://dex-floww.vercel.app/',
  source: 'https://github.com/Saynam221b/dex-floww',
};

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL'] },
  { group: 'Processing', items: ['Apache Spark', 'PySpark', 'Spark SQL', 'Databricks', 'Delta Lake'] },
  { group: 'Orchestration and modeling', items: ['Airflow (AWS MWAA)', 'dbt', 'Databricks Jobs', 'Dimensional modeling'] },
  { group: 'Cloud and warehouse', items: ['AWS (S3, MWAA)', 'Snowflake', 'SQL Server', 'Oracle Fusion (source)'] },
  { group: 'Practices', items: ['Incremental and idempotent ETL', 'Backfills', 'Data quality checks', 'Schema evolution', 'Pipeline observability', 'On-prem to cloud migration'] },
  { group: 'Tools', items: ['Git', 'SSIS', 'SSMS'] },
];

export const certifications = [
  'Databricks Certified Data Engineer Professional',
  'Databricks Certified Data Engineer Associate',
];

export const education = {
  degree: 'B.E., Electronics and Communication',
  school: 'Sir M. Visvesvaraya Institute of Technology, Bangalore',
  year: '2022',
};
