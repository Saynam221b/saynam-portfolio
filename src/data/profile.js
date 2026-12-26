// Everything the site says lives here. Keep it in sync with the resume PDF in /public.
// All numbers were confirmed by Saynam in Nov 2026.

export const person = {
  name: 'Saynam Sharma',
  role: 'Data Engineer II at KPI Partners',
  location: 'Pune, India',
  email: 'saynam1101@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saynam-sharma',
  github: 'https://github.com/Saynam221b',
  resume: '/resume.pdf',
  resumeName: 'Saynam_Sharma_Data_Engineer_Resume.pdf',
  photo: '/headshot.webp',
  facts: ['4+ years in data engineering', 'Databricks Certified Data Engineer Professional', 'Cut Spark runtimes 45–60%'],
  intro: 'I build batch pipelines on Databricks, Airflow, dbt and Snowflake that can be rerun or backfilled without breaking a single report.',
  mapHint: 'Pick any station on the map to see what I built there. The moving cars are data batches.',
  stripHint: 'Open a line, then tap any stop to see what I built there. The moving cars are data batches.',
  availability: 'Open to data engineering roles, remote or in Pune / Delhi NCR.',
};

// ---- The map -------------------------------------------------------------
// Coordinates live in a 1200 x 500 grid. Lines only run at 0, 45 and 90 degrees.
// traffic: looping batches per line (count + speed in map units/s), or a train that dwells at each stop.
// tick: how an ordinary station is drawn ('up' / 'down' ticks, 'bar' or 'bar-d' for line ends).
// board: the line's row on the departure board. `to` is the terminus, `highlights` flip in turn
// (22 characters at most), `status` replaces the live countdown, `rerun` lets a visitor replay the load.

const DEXFLOW_URL = 'https://dex-floww.vercel.app/';
// A DexFlow share link: opens straight onto a drawn lineage graph for a sample query, skipping the intro.
const DEXFLOW_DEMO_URL = `${DEXFLOW_URL}?q=OoSQKgEgBAsg9gOwC4AsA2BPAygQzQUwGcoBBLKACgCgpaosBRAGQYGEwoAREsBgfQBiAeQBKMHhTgAnACb4pfGTiT4ANFADkAUgCaAWi0BbDQEpS5Q4lTqsAVRgUkcJHjNkoU-ADd8CAK74NHQCIkIwUNJyUoRBtMAQDCIMEbLyisr4UAB8ALyaAEwADPkArHqFAIzlFRqxUADiobYAClAAQjpcPPzCYhKRaUoq6tr6RqZUJqpUYHAADqx+hE6G8sTu1HT0zGwcAMZLK2kAljI29o7OruZQaMcAZvhIx6t8XngBdSFhKVExW40hC12p0Dss4KsFKc6hASAA1EAAOXq9AuThcaDMWSgJUKeMmVEYLHYUEMhAAdJZkCh1GTyZ4fP41FBWEDEWBHHtyWCjlCZG5yF5jnM+DyIWsqN9wvBqZhcARiGSqAApIRIqCzBaHcXRKBIPZQISIvVcu6PZ6vd5oALZUkUhm+T6A4EdO2Uqw0t0OplUUScRIgt1U1BcBhYVhUJggGDgKAVfIAbiAA`;

export const lines = [
  { id: 'S', name: 'Snowflake line', project: 'Oracle Fusion to Snowflake ETL platform', color: 'var(--line-s)', path: 'M250 130 H1000',
    stops: ['fusion', 's3', 'airflow', 'dbt', 'snowflake'], traffic: { count: 3, speed: 150 },
    board: { to: 'Snowflake', highlights: ['15+ Airflow DAGs', '50+ dbt models', 'Triage under 30 min', 'Rerun-safe loads'],
      rerun: { result: 'No duplicates', landed: 'Landed, no duplicates', announce: 'Snowflake line rerun finished: it landed with no duplicates.' } } },
  { id: 'L', name: 'Lakehouse line', project: 'Databricks lakehouse pipelines', color: 'var(--line-l)', path: 'M150 30 L250 130 L370 250 H840',
    stops: ['dbcs', 'fusion', 'databricks', 'merge', 'facts'], traffic: { count: 3, speed: 125 },
    board: { to: 'Fact tables', highlights: ['Spark 45–60% faster', '10M+ row fact tables', '~50% less reprocessing'],
      rerun: { result: 'Merged, no duplicates', announce: 'Lakehouse line rerun finished: MERGE landed it with no duplicates.' } } },
  { id: 'M', name: 'Migration line', project: 'Clinical trials data platform', color: 'var(--line-m)', path: 'M110 350 H270 L370 250',
    stops: ['ssis', 'sqlserver', 'databricks'], traffic: { count: 2, speed: 100 },
    board: { to: 'Databricks', highlights: ['30+ SSIS packages', '10+ workflows migrated', 'Clinical trials data'] } },
  { id: 'C', name: 'Career line', project: 'Career', stripNote: 'Degree, roles and the next stop', color: 'var(--line-c)', path: 'M110 440 H1000',
    stops: ['degree', 'de1', 'de2', 'next'], traffic: { dwell: 1.1, speed: 190 },
    board: { to: 'Your team', highlights: ['Data Engineer II', 'Promoted Apr 2025', '4+ years in data', 'Remote, Pune or NCR'], status: 'Boarding',
      action: { label: 'Get in touch', href: '#contact' } } },
  { id: 'D', name: 'DexFlow branch', project: 'DexFlow', stripNote: 'My SQL lineage side project', color: 'var(--line-d)', path: 'M660 440 L760 340 H900',
    stops: ['de2', 'dexflow'], traffic: { count: 1, speed: 70 },
    board: { to: 'DexFlow', highlights: ['Paste SQL, see lineage', 'Lineage as a graph', 'Export PNG or SVG'], status: 'Live',
      action: { label: 'Open DexFlow', href: DEXFLOW_DEMO_URL, external: true } } },
];

export const stations = [
  // Snowflake line
  { id: 'fusion', name: 'Oracle Fusion', lines: ['S', 'L'], x: 250, y: 130, label: 'left', interchange: true,
    note: 'The source ERP for both lines. BI report extracts across several business domains are pulled on a schedule.' },
  { id: 's3', name: 'S3 landing', lines: ['S'], x: 440, y: 130, label: 'above', tick: 'up',
    note: 'Raw extracts land in S3 first, so any day can be reloaded straight from source.' },
  { id: 'airflow', name: 'Airflow (MWAA)', lines: ['S'], x: 620, y: 130, label: 'above', tick: 'up',
    note: '15+ DAGs on AWS MWAA. Every load is incremental and idempotent, so it can be rerun, backfilled or partly reprocessed without duplicating data.' },
  { id: 'dbt', name: 'dbt models', lines: ['S'], x: 800, y: 130, label: 'above', tick: 'up',
    note: '50+ fact and dimension models, with dbt tests, audit columns and schema-drift handling that stop bad source data before it reaches reports.' },
  { id: 'snowflake', name: 'Snowflake', lines: ['S'], x: 1000, y: 130, label: 'right', tick: 'bar',
    note: 'The reporting layer. Logging, audit tables and query monitoring cut failure triage from hours to under 30 minutes.' },
  // Lakehouse line
  { id: 'dbcs', name: 'DBCS history', lines: ['L'], x: 150, y: 30, label: 'right', tick: 'bar-d',
    note: 'Years of historical data from Oracle DBCS, merged with the incoming Oracle Fusion loads.' },
  { id: 'databricks', name: 'Databricks', lines: ['L', 'M'], x: 370, y: 250, label: 'below-right', interchange: true,
    note: 'PySpark and Spark SQL jobs. Redesigned partitioning, removed unnecessary shuffles and tuned clusters: runtimes dropped 45–60%. Also where 10+ legacy SSIS workflows were migrated.' },
  { id: 'merge', name: 'Delta MERGE', lines: ['L'], x: 600, y: 250, label: 'below', tick: 'down',
    note: 'MERGE logic that handles late-arriving data, duplicates, malformed records and schema changes.' },
  { id: 'facts', name: 'Fact tables', lines: ['L'], x: 840, y: 250, label: 'right', tick: 'bar',
    note: 'Fact tables of 10M+ rows, deduplicated with window functions. Rerun-safe recovery cut manual reprocessing by about half.' },
  // Migration line
  { id: 'ssis', name: 'SSIS packages', lines: ['M'], x: 110, y: 350, label: 'above', tick: 'bar',
    note: '30+ SSIS packages and SQL Server stored procedures moving clinical trial data between EDC, CTMS, Payments and OPRA.' },
  { id: 'sqlserver', name: 'SQL Server', lines: ['M'], x: 270, y: 350, label: 'below', tick: 'down',
    note: 'The on-prem platform being retired. Fixed source-to-target mapping and data quality issues across all four source systems.' },
  // Career line
  { id: 'degree', name: 'B.E. 2022', lines: ['C'], x: 110, y: 440, label: 'below', tick: 'bar', sub: 'Electronics and Communication',
    note: 'B.E. in Electronics and Communication, Sir M. Visvesvaraya Institute of Technology, Bangalore.' },
  { id: 'de1', name: 'Data Engineer', lines: ['C'], x: 380, y: 440, label: 'below', tick: 'down', sub: 'KPI Partners, Sep 2022',
    note: 'Joined KPI Partners in Pune (remote) and built the pipelines on the lines above.' },
  { id: 'de2', name: 'Data Engineer II', lines: ['C', 'D'], x: 660, y: 440, label: 'below', interchange: true, sub: 'Promoted Apr 2025',
    note: 'Promoted to Data Engineer II in the April 2025 appraisal.' },
  { id: 'next', name: 'Next stop', lines: ['C'], x: 1000, y: 440, label: 'right', tick: 'bar', sub: 'Your team?',
    note: 'Databricks Certified Data Engineer Professional, looking for the next data engineering role. Remote, or Pune / Delhi NCR.',
    links: [{ href: '#contact', label: 'Get in touch' }] },
  // DexFlow branch
  { id: 'dexflow', name: 'DexFlow', lines: ['D'], x: 900, y: 340, label: 'right', tick: 'bar', sub: 'Live side project',
    note: 'My SQL lineage tool: paste a query and see which tables feed which, as an interactive graph.',
    links: [{ href: DEXFLOW_DEMO_URL, label: 'Open DexFlow', external: true }, { href: '#dexflow', label: 'Read more' }] },
];

// ---- Experience ------------------------------------------------------------

export const experience = {
  company: 'KPI Partners',
  where: 'Pune, India (remote)',
  roles: [
    { title: 'Data Engineer II', dates: 'Apr 2025 – present' },
    { title: 'Data Engineer', dates: 'Sep 2022 – Mar 2025' },
  ],
  projects: [
    {
      line: 'S',
      stack: ['Airflow (MWAA)', 'S3', 'dbt', 'Snowflake', 'Python', 'SQL'],
      figures: [
        { value: '15+', label: 'Airflow DAGs, all rerun-safe' },
        { value: '50+', label: 'dbt fact and dimension models' },
        { value: '<30 min', label: 'failure triage, down from hours' },
      ],
      points: [
        'Built an Airflow and dbt platform that lands Oracle Fusion extracts in S3 and loads them into Snowflake, delivering 50+ fact and dimension models for enterprise reporting.',
        'Designed incremental, idempotent loads so any of 15+ DAGs can be rerun, backfilled or partly reprocessed without duplicating or corrupting production data.',
        'Added dbt tests, audit columns and schema-drift handling that stop bad source data before it reaches reports.',
        'Built logging, audit tables and Snowflake query monitoring that cut failure triage from hours to under 30 minutes.',
      ],
    },
    {
      line: 'L',
      stack: ['Databricks', 'PySpark', 'Spark SQL', 'Delta Lake'],
      figures: [
        { value: '45–60%', label: 'faster Spark runtimes' },
        { value: '10M+', label: 'rows in the fact tables' },
        { value: '~50%', label: 'less manual reprocessing' },
      ],
      points: [
        'Cut pipeline runtimes by 45–60% by redesigning partitioning, removing unnecessary shuffles and tuning cluster configs.',
        'Built PySpark and Spark SQL pipelines that merge historical DBCS data with incremental Oracle Fusion loads into fact tables of 10M+ rows.',
        'Used Delta Lake MERGE to handle late-arriving data, duplicates, malformed records and schema changes.',
        'Stabilized flaky production jobs with error handling and rerun-safe recovery, cutting manual reprocessing by about half.',
      ],
    },
    {
      line: 'M',
      stack: ['SSIS', 'SQL Server', 'Databricks'],
      figures: [
        { value: '30+', label: 'SSIS packages maintained' },
        { value: '10+', label: 'workflows migrated to Databricks' },
        { value: '4', label: 'source systems: EDC, CTMS, Payments, OPRA' },
      ],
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
  summary: 'Paste a SQL query and see which tables feed which, drawn as an interactive lineage graph.',
  points: [
    'Parses complex SQL into a table dependency graph, laid out with Dagre and React Flow.',
    'Explains the query step by step, with optional LLM help through Groq.',
    'Share a query by URL, or export the graph as PNG or SVG.',
  ],
  stack: ['React', 'React Flow', 'node-sql-parser', 'Groq'],
  live: DEXFLOW_DEMO_URL,
  source: 'https://github.com/Saynam221b/dex-floww',
  // A capture of the live app, zoomed in on a sample query
  shot: {
    src: '/dexflow.webp',
    width: 1396,
    height: 660,
    alt: 'Screenshot of DexFlow: a query’s “monthly” CTE drawn as three connected steps, FROM orders, GROUP BY customer_id and SELECT, each with a short explanation.',
    caption: 'DexFlow on a sample query, following one CTE from its source table to its output.',
  },
};

// Map index: each tool, the lines it runs on, and the station that shows it best (if one does).
export const skillIndex = [
  { name: 'Airflow (AWS MWAA)', lines: ['S'], station: 'airflow' },
  { name: 'Apache Spark / PySpark', lines: ['L', 'M'], station: 'databricks' },
  { name: 'AWS S3', lines: ['S'], station: 's3' },
  { name: 'Databricks', lines: ['L', 'M'], station: 'databricks' },
  { name: 'dbt', lines: ['S'], station: 'dbt' },
  { name: 'Delta Lake', lines: ['L'], station: 'merge' },
  { name: 'Dimensional modeling', lines: ['S', 'L'], station: 'dbt' },
  { name: 'Git', lines: ['S', 'L', 'M'] },
  { name: 'Oracle Fusion (source)', lines: ['S', 'L'], station: 'fusion' },
  { name: 'Python', lines: ['S', 'L'] },
  { name: 'Snowflake', lines: ['S'], station: 'snowflake' },
  { name: 'Spark SQL', lines: ['L'], station: 'databricks' },
  { name: 'SQL', lines: ['S', 'L', 'M'] },
  { name: 'SQL Server', lines: ['M'], station: 'sqlserver' },
  { name: 'SSIS / SSMS', lines: ['M'], station: 'ssis' },
];

export const practices = [
  'Incremental and idempotent ETL',
  'Backfills and partial reprocessing',
  'Data quality checks',
  'Schema evolution',
  'Pipeline observability',
  'On-prem to cloud migration',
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
