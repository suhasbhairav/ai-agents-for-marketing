insert into workspaces (id, name) values ('00000000-0000-0000-0000-000000000001', 'Northstar Growth') on conflict do nothing;

insert into campaigns (workspace_id, name, status)
values
('00000000-0000-0000-0000-000000000001', 'Stalled enterprise nurture', 'awaiting_review'),
('00000000-0000-0000-0000-000000000001', 'Customer reactivation Q3', 'draft')
on conflict do nothing;
