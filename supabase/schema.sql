-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  position text,
  jersey_number integer,
  phone text,
  bio text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Teams table
create table if not exists public.teams (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  sport text not null default 'Football',
  logo_url text,
  color text default '#10b981',
  invite_code text unique default upper(substring(md5(random()::text), 1, 6)),
  created_by uuid references public.profiles(id),
  created_at timestamp with time zone default now()
);

-- Team members
create table if not exists public.team_members (
  id uuid default gen_random_uuid() primary key,
  team_id uuid references public.teams(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  role text default 'player' check (role in ('admin', 'coach', 'player')),
  joined_at timestamp with time zone default now(),
  unique(team_id, user_id)
);

-- Events
create table if not exists public.events (
  id uuid default gen_random_uuid() primary key,
  team_id uuid references public.teams(id) on delete cascade,
  title text not null,
  description text,
  type text not null check (type in ('match', 'training', 'meeting', 'other')),
  location text,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone,
  is_home boolean,
  opponent text,
  status text default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
  created_by uuid references public.profiles(id),
  created_at timestamp with time zone default now()
);

-- Event attendances
create table if not exists public.event_attendances (
  id uuid default gen_random_uuid() primary key,
  event_id uuid references public.events(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  status text not null check (status in ('present', 'absent', 'maybe')),
  note text,
  responded_at timestamp with time zone default now(),
  unique(event_id, user_id)
);

-- Messages
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  team_id uuid references public.teams(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  content text not null,
  type text default 'message' check (type in ('message', 'announcement')),
  created_at timestamp with time zone default now()
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.events enable row level security;
alter table public.event_attendances enable row level security;
alter table public.messages enable row level security;

-- Profiles: users can read all, update their own
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert their own profile" on public.profiles for insert with check (auth.uid() = id);

-- Teams: viewable by members
create policy "Teams viewable by members" on public.teams for select using (
  exists (select 1 from public.team_members where team_id = teams.id and user_id = auth.uid())
);
create policy "Teams can be created by authenticated users" on public.teams for insert with check (auth.uid() is not null);
create policy "Teams can be updated by admins" on public.teams for update using (
  exists (select 1 from public.team_members where team_id = teams.id and user_id = auth.uid() and role = 'admin')
);

-- Team members
create policy "Team members viewable by team members" on public.team_members for select using (
  exists (select 1 from public.team_members tm where tm.team_id = team_members.team_id and tm.user_id = auth.uid())
);
create policy "Admins can manage team members" on public.team_members for all using (
  exists (select 1 from public.team_members where team_id = team_members.team_id and user_id = auth.uid() and role = 'admin')
);
create policy "Users can join teams" on public.team_members for insert with check (auth.uid() = user_id);

-- Events
create policy "Events viewable by team members" on public.events for select using (
  exists (select 1 from public.team_members where team_id = events.team_id and user_id = auth.uid())
);
create policy "Events can be created by team members" on public.events for insert with check (
  exists (select 1 from public.team_members where team_id = team_id and user_id = auth.uid())
);
create policy "Events can be updated by admins and coaches" on public.events for update using (
  exists (select 1 from public.team_members where team_id = events.team_id and user_id = auth.uid() and role in ('admin', 'coach'))
);

-- Attendances
create policy "Attendances viewable by team members" on public.event_attendances for select using (
  exists (
    select 1 from public.events e
    join public.team_members tm on tm.team_id = e.team_id
    where e.id = event_attendances.event_id and tm.user_id = auth.uid()
  )
);
create policy "Users can manage their own attendance" on public.event_attendances for all using (auth.uid() = user_id);

-- Messages
create policy "Messages viewable by team members" on public.messages for select using (
  exists (select 1 from public.team_members where team_id = messages.team_id and user_id = auth.uid())
);
create policy "Messages can be created by team members" on public.messages for insert with check (
  exists (select 1 from public.team_members where team_id = team_id and user_id = auth.uid())
);

-- Trigger to create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
