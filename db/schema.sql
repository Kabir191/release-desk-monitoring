
create table if not exists metric_samples(id bigserial primary key, provider text not null, metric text not null, value numeric, unit text, source text not null, labels jsonb default '{}', captured_at timestamptz default now());
create index if not exists idx_metric_time on metric_samples(provider,metric,captured_at desc);
create table if not exists incidents(id uuid primary key default gen_random_uuid(), fingerprint text unique not null, severity text, title text, detail text, status text default 'open', acknowledged_by text, acknowledged_at timestamptz, created_at timestamptz default now(), resolved_at timestamptz);
create table if not exists alerts(id uuid primary key default gen_random_uuid(), incident_id uuid references incidents(id), channel text, status text, created_at timestamptz default now());
create table if not exists cost_accounts(id uuid primary key default gen_random_uuid(), provider text unique, plan text, currency text default 'USD', allowance text, renewal_date date, source text default 'manual', updated_at timestamptz default now());
create table if not exists expense_entries(id uuid primary key default gen_random_uuid(), provider text, amount numeric, currency text default 'USD', period_start date, period_end date, used_pct numeric, source text default 'manual', note text, created_at timestamptz default now());
create table if not exists manual_entries(id uuid primary key default gen_random_uuid(), kind text, payload jsonb, created_by text, created_at timestamptz default now());
create table if not exists collector_state(collector text primary key, last_run_at timestamptz, last_status text, last_error text, cursor text, updated_at timestamptz default now());
create table if not exists tenant_snapshots(id bigserial primary key, tenant text, db_bytes bigint, document_bytes bigint, users int, captured_at timestamptz default now());
create table if not exists audit_log(id bigserial primary key, actor text, action text, detail jsonb, created_at timestamptz default now());
