# Production Migration Guide

## Overview

This guide covers migrating from Supabase local development to production environment.

## Timeline

Production migration should occur after all core features are complete (post v0.050).

## Migration Steps

### Step 1: Create Production Supabase Project

1. Create new project at [supabase.com](https://supabase.com)
2. Note the project URL and anon key
3. Configure the same auth providers (Google OAuth)
4. Set up production redirect URLs

### Step 2: Database Migration

```bash
# Export schema from local
supabase db dump -f schema.sql

# Apply to production (via Supabase dashboard or CLI)
supabase db push --linked
```

**Checklist:**
- [ ] All tables created
- [ ] RLS policies applied
- [ ] Indexes created
- [ ] ENUMs defined
- [ ] Functions and triggers deployed

### Step 3: Environment Configuration

Update environment variables:

```env
# Local → Production
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...  # Server-side only
```

### Step 4: Auth Provider Setup

1. Update Google OAuth credentials for production domain
2. Configure redirect URLs in Google Cloud Console
3. Update Supabase auth settings with new client ID/secret

### Step 5: Storage & Realtime

1. Create storage buckets (documents, avatars)
2. Apply storage policies
3. Enable Realtime for required tables

### Step 6: Data Migration (if applicable)

If migrating existing data:
1. Export from local: `supabase db dump --data-only`
2. Review and sanitize data
3. Import to production

### Step 7: Testing

**Pre-launch checklist:**
- [ ] Auth flow works (sign up, sign in, sign out)
- [ ] RLS policies enforce correct access
- [ ] All CRUD operations function
- [ ] File uploads work
- [ ] Realtime subscriptions work
- [ ] Email notifications send

### Step 8: DNS & Deployment

1. Configure Vercel environment variables
2. Set up production domain
3. Enable HTTPS
4. Deploy application

## Rollback Plan

If issues occur:
1. Revert Vercel deployment to previous version
2. Keep local Supabase running as backup
3. Document any data that needs re-sync

## Security Checklist

- [ ] Service role key only used server-side
- [ ] RLS enabled on all tables
- [ ] No sensitive data in client-accessible tables
- [ ] Rate limiting configured
- [ ] CORS configured for production domain only

## Monitoring

Set up monitoring for:
- Database performance (Supabase dashboard)
- API errors (Vercel logs)
- Auth failures (Supabase auth logs)
- Storage usage (Supabase dashboard)
