create extension if not exists pgcrypto;

create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  clerk_user_id text not null,
  role text not null check (role in ('owner','admin','marketer','analyst','reviewer','viewer')),
  created_at timestamptz default now(),
  unique(workspace_id, clerk_user_id)
);

create table if not exists hubspot_contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  hubspot_id text not null,
  email text,
  lifecycle_stage text,
  properties jsonb default '{}'::jsonb,
  archived boolean default false,
  hubspot_created_at timestamptz,
  hubspot_updated_at timestamptz,
  synced_at timestamptz default now(),
  unique(workspace_id, hubspot_id)
);

create table if not exists hubspot_companies (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  hubspot_id text not null,
  name text,
  industry text,
  properties jsonb default '{}'::jsonb,
  archived boolean default false,
  synced_at timestamptz default now(),
  unique(workspace_id, hubspot_id)
);

create table if not exists hubspot_deals (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  hubspot_id text not null,
  deal_name text,
  deal_stage text,
  amount numeric,
  properties jsonb default '{}'::jsonb,
  archived boolean default false,
  synced_at timestamptz default now(),
  unique(workspace_id, hubspot_id)
);

create table if not exists marketing_opportunities (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  type text not null,
  title text not null,
  status text not null default 'new',
  priority_score int not null,
  confidence_score int not null,
  evidence jsonb default '[]'::jsonb,
  audience_definition jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists saved_audiences (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  definition jsonb not null,
  estimated_size int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists campaigns (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  status text not null check (status in ('idea','analysing','draft','awaiting_review','changes_requested','approved','scheduled','published','rejected','archived')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists campaign_versions (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  version_number int not null,
  content jsonb not null default '{}'::jsonb,
  approval_status text default 'draft',
  ai_generated boolean default false,
  immutable boolean default false,
  created_at timestamptz default now(),
  unique(campaign_id, version_number)
);

create table if not exists activity_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  actor_type text not null,
  actor_id text,
  action text not null,
  entity_type text,
  entity_id text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table hubspot_contacts enable row level security;
alter table hubspot_companies enable row level security;
alter table hubspot_deals enable row level security;
alter table marketing_opportunities enable row level security;
alter table saved_audiences enable row level security;
alter table campaigns enable row level security;
alter table campaign_versions enable row level security;
alter table activity_events enable row level security;

create index if not exists idx_contacts_workspace_email on hubspot_contacts(workspace_id, email);
create index if not exists idx_contacts_lifecycle on hubspot_contacts(workspace_id, lifecycle_stage);
create index if not exists idx_deals_workspace_stage on hubspot_deals(workspace_id, deal_stage);
create index if not exists idx_opportunities_priority on marketing_opportunities(workspace_id, priority_score desc);
create index if not exists idx_campaigns_status on campaigns(workspace_id, status);
