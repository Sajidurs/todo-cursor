# Minimalist To-Do List

A clean, modern, and minimalist To-Do List application focused on clarity, speed, and ease of use.

## Features

- ✨ **Add tasks** - Simple text input with Enter key support
- ✅ **Mark complete** - Checkbox to toggle task completion
- ✏️ **Edit inline** - Click on any task to edit it directly
- 🗑️ **Delete tasks** - Hover over a task to reveal the delete button
- 🧹 **Clear completed** - Remove all completed tasks at once
- 💾 **Persistent storage** - Tasks are saved to Supabase database
- 📱 **Fully responsive** - Works beautifully on desktop, tablet, and mobile
- ♿ **Accessible** - High contrast, clear focus states, and proper ARIA labels

## Getting Started

### Prerequisites

1. **Supabase Account**: You need a Supabase project with a `todos` table
2. **Database Schema**: Create a table named `todos` with these columns:
   - `id` (uuid, primary key, default: `gen_random_uuid()`)
   - `title` (text, not null)
   - `is_done` (boolean, default: false)
   - `created_at` (timestamp, default: `now()`)

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
   Get these values from your Supabase project settings (Settings → API).

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`)

### Database Setup (SQL)

Run this SQL in your Supabase SQL Editor to create the `todos` table:

```sql
create table todos (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  is_done boolean default false,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (optional, for public access)
alter table todos enable row level security;

-- Create a policy that allows anyone to read/write (for demo purposes)
create policy "Allow public access" on todos
  for all using (true) with check (true);
```

## Usage

- **Add a task**: Type in the input field and press Enter
- **Complete a task**: Click the checkbox next to the task
- **Edit a task**: Click on the task text to edit it inline
- **Delete a task**: Hover over a task and click the × button
- **Clear completed**: Click the "Clear completed" button at the bottom

## Design Philosophy

This application follows minimalist design principles:
- Generous white space
- Neutral color palette with a single accent color
- Large, readable typography
- Smooth micro-interactions
- No visual clutter
- Fast and intuitive user experience

## Browser Support

Works in all modern browsers that support:
- ES6 JavaScript (classes, arrow functions, etc.)
- CSS Grid and Flexbox
- Local Storage API

## File Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Minimalist styling
├── app.js          # Application logic with Supabase integration
├── supabase.js     # Supabase client configuration
├── vite.config.js  # Vite configuration
├── package.json    # Dependencies and scripts
├── .env            # Environment variables (create this file)
└── README.md       # This file
```

## Technical Details

- **Supabase Integration** - All CRUD operations use Supabase database
- **Vite** - Modern build tool for ES modules and environment variables
- **Object-oriented** - Clean Task and TaskManager classes
- **Accessible** - WCAG compliant with proper ARIA labels
- **Mobile-first** - Responsive design with touch-friendly controls

### CRUD Operations

All operations are fully integrated with Supabase:

- **Create**: `supabase.from("todos").insert({ title })`
- **Read**: `supabase.from("todos").select("*").order("created_at")`
- **Update**: `supabase.from("todos").update({ title/is_done }).eq("id", id)`
- **Delete**: `supabase.from("todos").delete().eq("id", id)`

## Deployment

### Building for Production

1. **Build the project**:
   ```bash
   npm run build
   ```
   This creates a `dist/` folder with optimized production files.

2. **Preview the production build** (optional):
   ```bash
   npm run preview
   ```

### Hosting Options

You can deploy to any static hosting service:

- **Vercel**: Connect your GitHub repo and deploy automatically
- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **GitHub Pages**: Deploy the `dist/` folder contents
- **Cloudflare Pages**: Connect your repository

### Environment Variables for Production

Make sure to set environment variables on your hosting platform:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

**Note**: Never commit your `.env` file to Git. Use your hosting platform's environment variable settings.

## License

This project is open source and available for personal use.

