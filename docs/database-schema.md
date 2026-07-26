# Database Schema (proposed — for the dynamic-content phase)

The current site has no database; content lives in `src/lib/*.ts`. This
schema is a starting point for when Blog, Careers, or self-serve Portfolio
editing move off static files and onto MySQL/PostgreSQL. Table names use
`snake_case`; adjust to your ORM's convention (Prisma, Sequelize, etc.).

## `services`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| slug | varchar(120), unique | URL segment, e.g. `technology-consulting` |
| name | varchar(160) | |
| tagline | varchar(240) | |
| summary | text | |
| icon_key | varchar(40) | Maps to an icon in the front-end icon set |
| description | text[] or jsonb | Ordered paragraphs |
| deliverables | jsonb | Array of strings |
| engagement_model | jsonb | Array of `{ step, detail }` |
| created_at / updated_at | timestamp | |

## `case_studies`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| slug | varchar(120), unique | |
| client_name | varchar(160) | |
| industry | varchar(100) | |
| title | varchar(240) | |
| summary | text | |
| challenge | text | |
| approach | jsonb | Array of strings |
| result | text | |
| featured | boolean, default false | Controls homepage placement |
| created_at / updated_at | timestamp | |

## `case_study_kpis`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| case_study_id | uuid / int, FK → case_studies.id | |
| label | varchar(120) | |
| value | varchar(60) | Kept as text to allow "9d → 14h" style values |
| sort_order | int | |

## `case_study_services` (join table)

| Column | Type | Notes |
|---|---|---|
| case_study_id | FK → case_studies.id | |
| service_id | FK → services.id | |

## `testimonials`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| quote | text | |
| author_name | varchar(160) | |
| author_title | varchar(160) | |
| company | varchar(160) | |
| type | enum('text','video') | |
| video_url | varchar(300), nullable | |
| video_thumbnail_url | varchar(300), nullable | |
| published | boolean, default true | |

## `leadership_members`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| name | varchar(160) | |
| role | varchar(160) | |
| bio | text | |
| photo_url | varchar(300), nullable | |
| sort_order | int | |

## `blog_posts` (for the Blog scalability extension)

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| slug | varchar(160), unique | |
| title | varchar(240) | |
| excerpt | text | |
| body_markdown | text | |
| author_id | FK → leadership_members.id, nullable | |
| published_at | timestamp, nullable | Null = draft |
| created_at / updated_at | timestamp | |

## `job_openings` (for the Careers scalability extension)

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| slug | varchar(160), unique | |
| title | varchar(200) | |
| practice | varchar(100) | e.g. "Engineering", "Business Operations" |
| location | varchar(120) | |
| employment_type | varchar(60) | e.g. "Full-time" |
| description_markdown | text | |
| is_open | boolean, default true | |
| created_at / updated_at | timestamp | |

## `contact_submissions`

| Column | Type | Notes |
|---|---|---|
| id | uuid / serial | Primary key |
| name | varchar(160) | |
| company | varchar(160) | |
| email | varchar(200) | |
| service_of_interest | varchar(160), nullable | |
| message | text | |
| crm_sync_status | varchar(40), default 'pending' | Tracks whether it reached HubSpot/Zoho |
| created_at | timestamp | |

Only add this table if you want a local audit log independent of the CRM —
otherwise the CRM itself is the system of record and this table is optional.
