# 🚀 Quick Start - Headless CMS

## Current Setup ✅

Your portfolio is **already working** with the headless CMS architecture!

```
Portfolio (Frontend) ──► API Layer ──► content-api/ folder
```

## Test It Now

```bash
npm run dev
```

Visit `http://localhost:3000` - All content is being served from the `content-api/` folder.

## Update Content in 3 Steps

### 1. Edit JSON File
```bash
# Example: Update your name or projects
nano content-api/about.json
```

### 2. Save Changes
```bash
# Just save the file - no commit needed for local testing
```

### 3. Refresh Browser
```bash
# Wait ~60 seconds for cache, or restart dev server for immediate changes
```

## Files You Can Edit

| File | What It Controls |
|------|------------------|
| `navigation.json` | Menu items in navbar |
| `about.json` | About section content |
| `projects.json` | Projects showcase |
| `blogs.json` | Blog posts list |
| `patterns/*.mdx` | Design pattern articles |

## Host on GitHub (Optional)

When you're ready to go to production:

1. **Create a new repo** named `portfolio-content`
2. **Copy this folder** to that repo
3. **Update .env.local**:
   ```env
   NEXT_PUBLIC_CONTENT_API_URL=https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main
   ```
4. **Deploy your portfolio**

Now you can update content by just committing to the `portfolio-content` repo!

## Examples

### Add a New Project
Edit `projects.json`:
```json
{
  "projects": [
    {
      "id": "my-new-project",
      "title": "Amazing App",
      "badge": { "text": "New", "color": "blue" },
      "description": ["Built with Next.js", "Deployed on Vercel"],
      "link": "https://myapp.com",
      "linkText": "View Project"
    }
  ]
}
```

### Update About Info
Edit `about.json`:
```json
{
  "description": [
    "I'm a developer with X years of experience...",
    "I specialize in..."
  ]
}
```

### Add Navigation Link
Edit `navigation.json`:
```json
{
  "links": [
    {
      "id": "blog",
      "label": "Blog",
      "href": "/blogs"
    }
  ]
}
```

## That's It! 🎉

- ✅ No database needed
- ✅ No complex setup
- ✅ Just edit JSON files
- ✅ Content is version controlled
- ✅ Easy to deploy

---

**Need help?** Check `SETUP.md` for detailed instructions.

