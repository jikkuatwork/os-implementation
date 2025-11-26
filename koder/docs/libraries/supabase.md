# Supabase Documentation

> Source: Context7 - /supabase/supabase
> Last Updated: 2025-11-26

## Overview

Supabase is an open-source backend platform providing a full Postgres database, authentication, storage, real-time subscriptions, and edge functions.

## Core Features

- **Database**: Full PostgreSQL database with Row Level Security (RLS)
- **Authentication**: Multiple auth methods (email, OAuth, magic links)
- **Storage**: File storage with access policies
- **Real-time**: Subscribe to database changes
- **Edge Functions**: Serverless functions

## Database & Row Level Security (RLS)

### User Profiles Table with RLS

```sql
-- Create a table for public profiles
create table profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Policy: Anyone can view profiles
create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

-- Policy: Users can insert their own profile
create policy "Users can insert their own profile." on profiles
  for insert with check ((select auth.uid()) = id);

-- Policy: Users can update their own profile
create policy "Users can update own profile." on profiles
  for update using ((select auth.uid()) = id);
```

### Auto-Create Profile on Signup

```sql
-- Trigger to create profile when user signs up
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

## Storage

### Create Storage Buckets

```sql
-- Public bucket for avatars
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true);

-- Private bucket for user files
insert into storage.buckets (id, name, public)
values ('private-files', 'private-files', false);
```

### Storage Policies

```sql
-- Public: Anyone can view avatar images
create policy "Avatar images are publicly accessible"
  on storage.objects for select
  using (bucket_id = 'avatars');

-- Authenticated users can upload avatars
create policy "Anyone can upload an avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    AND auth.role() = 'authenticated'
  );

-- Users can update their own avatars
create policy "Users can update own avatar"
  on storage.objects for update
  using (
    auth.uid()::text = (storage.foldername(name))[1]
    AND bucket_id = 'avatars'
  );

-- Users can delete their own avatars
create policy "Users can delete own avatar"
  on storage.objects for delete
  using (
    auth.uid()::text = (storage.foldername(name))[1]
    AND bucket_id = 'avatars'
  );

-- Private files: Users can only access their own
create policy "Users can access own private files"
  on storage.objects for select
  using (
    bucket_id = 'private-files'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can upload own private files"
  on storage.objects for insert
  with check (
    bucket_id = 'private-files'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
```

## Authentication

### Anonymous Users Cleanup

```sql
-- Delete inactive anonymous users older than 30 days
delete from auth.users
where is_anonymous is true and created_at < now() - interval '30 days';
```

### Auth Hook Permissions

```sql
-- Grant usage on schema for auth admin
grant usage on schema public to supabase_auth_admin;
```

## TypeScript Integration

### Generate Types

```bash
# Generate types from your database schema
supabase gen types typescript --project-id your-project-id > types/database.ts
```

### SvelteKit Integration

```ts
// app.d.ts
import { SupabaseClient, Session, User } from '@supabase/supabase-js'
import { Database } from './DatabaseDefinitions'

declare global {
  namespace App {
    interface Locals {
      supabase: SupabaseClient<Database>
      safeGetSession(): Promise<{ session: Session | null; user: User | null }>
    }
    interface PageData {
      session: Session | null
      user: User | null
    }
  }
}
```

## JavaScript Client

### Installation

```bash
npm install @supabase/supabase-js
```

### Initialize Client

```typescript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://your-project.supabase.co',
  'your-anon-key'
)
```

### Basic Operations

```typescript
// Select data
const { data, error } = await supabase
  .from('profiles')
  .select('*')

// Insert data
const { data, error } = await supabase
  .from('profiles')
  .insert({ username: 'johndoe', full_name: 'John Doe' })

// Update data
const { data, error } = await supabase
  .from('profiles')
  .update({ full_name: 'Jane Doe' })
  .eq('id', userId)

// Delete data
const { error } = await supabase
  .from('profiles')
  .delete()
  .eq('id', userId)
```

### Authentication

```typescript
// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
})

// Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
})

// Sign out
const { error } = await supabase.auth.signOut()

// Get current session
const { data: { session } } = await supabase.auth.getSession()

// Get current user
const { data: { user } } = await supabase.auth.getUser()
```

### Storage Operations

```typescript
// Upload file
const { data, error } = await supabase.storage
  .from('avatars')
  .upload('public/avatar1.png', file)

// Download file
const { data, error } = await supabase.storage
  .from('avatars')
  .download('public/avatar1.png')

// Get public URL
const { data } = supabase.storage
  .from('avatars')
  .getPublicUrl('public/avatar1.png')

// Delete file
const { error } = await supabase.storage
  .from('avatars')
  .remove(['public/avatar1.png'])
```

## S3-Compatible Access

```javascript
import { S3Client } from '@aws-sdk/client-s3'

const {
  data: { session },
} = await supabase.auth.getSession()

const client = new S3Client({
  forcePathStyle: true,
  region: 'project_region',
  endpoint: 'https://project_ref.storage.supabase.co/storage/v1/s3',
  credentials: {
    accessKeyId: 'project_ref',
    secretAccessKey: 'anonKey',
    sessionToken: session.access_token,
  },
})
```

## Real-time Subscriptions

```typescript
// Subscribe to changes
const subscription = supabase
  .channel('profiles-changes')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'profiles' },
    (payload) => {
      console.log('Change received!', payload)
    }
  )
  .subscribe()

// Unsubscribe
supabase.removeChannel(subscription)
```
