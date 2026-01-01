# Deployment Checklist

## Pre-Deployment Checklist

### ✅ Code Quality
- [x] All CRUD operations working (Create, Read, Update, Delete)
- [x] Error handling implemented
- [x] Debug console.logs removed (error logs kept for debugging)
- [x] Code follows best practices

### ✅ Security
- [x] `.env` file is in `.gitignore` (never commit secrets!)
- [x] `.env.example` provided for reference
- [x] Only using Supabase anon key (public key, safe for client-side)
- [x] Row Level Security (RLS) policies configured in Supabase

### ✅ Database
- [x] `todos` table created in Supabase
- [x] RLS policies configured
- [x] Table schema matches code expectations:
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `is_done` (boolean, default false)
  - `created_at` (timestamp, default now())

### ✅ Build Configuration
- [x] `package.json` has build scripts
- [x] Vite configuration exists
- [x] All dependencies installed

## Deployment Steps

### 1. Build for Production
```bash
npm run build
```
This creates an optimized `dist/` folder.

### 2. Set Environment Variables on Hosting Platform

**Required Variables:**
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

### 3. Deploy Options

#### Option A: Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in project settings
5. Deploy!

#### Option B: Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. New site from Git → Select repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables in Site settings → Environment variables
6. Deploy!

#### Option C: GitHub Pages
1. Build the project: `npm run build`
2. Push `dist/` folder contents to `gh-pages` branch
3. Enable GitHub Pages in repository settings
4. Note: You'll need to set environment variables differently (consider using build-time replacement)

### 4. Post-Deployment
- [ ] Test all CRUD operations on live site
- [ ] Verify environment variables are set correctly
- [ ] Test on mobile devices
- [ ] Check browser console for any errors

## Troubleshooting

### App loads but tasks don't appear
- Check browser console for errors
- Verify Supabase URL and key are correct
- Verify `todos` table exists and has RLS policies

### Build fails
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (Vite requires Node 14+)

### Environment variables not working
- Make sure variables start with `VITE_` prefix
- Restart dev server after changing `.env` file
- For production, set variables in hosting platform settings

