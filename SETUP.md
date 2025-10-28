# Headless CMS Setup Guide

This guide will help you set up the headless CMS architecture for your portfolio.

## 📋 Overview

This portfolio uses a headless CMS approach where all content is stored separately and fetched via API calls. This allows you to:
- Update content without touching code
- Host content on GitHub
- Easily manage multiple environments
- Share content across multiple sites

## 🚀 Quick Start

### Option 1: Local Development (Default)

1. **No additional setup needed!** The portfolio is configured to serve content from the local `content-api` folder during development.

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Content is served from:** `http://localhost:3000/content-api/*`

### Option 2: GitHub Repository (Production)

#### Step 1: Create Content Repository

1. Create a new GitHub repository (e.g., `portfolio-content`)

2. Copy the entire `content-api` folder contents to this repository:
   ```bash
   cd content-api
   git init
   git add .
   git commit -m "Initial content"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio-content.git
   git push -u origin main
   ```

#### Step 2: Configure Portfolio

1. Create a `.env.local` file in your portfolio root:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and update the URL:
   ```env
   NEXT_PUBLIC_CONTENT_API_URL=https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main
   ```

3. Rebuild and deploy your portfolio:
   ```bash
   npm run build
   npm start
   ```

## 📁 Content Structure

```
content-api/
├── navigation.json      # Navigation menu configuration
├── about.json          # About section content
├── projects.json       # Projects showcase data
├── blogs.json          # Blog posts metadata
├── patterns/           # Design patterns MDX files
└── README.md
```

## ✏️ Editing Content

### Navigation (`navigation.json`)

Update your navigation menu:
```json
{
  "brand": {
    "text": ".ps",
    "href": "/"
  },
  "links": [
    {
      "id": "design-patterns",
      "label": "Design Patterns",
      "href": "/patterns"
    }
  ]
}
```

### About Section (`about.json`)

Update your about information:
```json
{
  "title": "About Me",
  "description": ["Paragraph 1", "Paragraph 2"],
  "achievement": {
    "text": "Your achievement text",
    "icon": "trophy"
  },
  "links": [
    {
      "id": "leetcode",
      "label": "LeetCode",
      "url": "https://leetcode.com/u/username/",
      "badge": "280+ solved",
      "color": "orange"
    }
  ]
}
```

### Projects (`projects.json`)

Add or update projects:
```json
{
  "title": "Featured Projects",
  "projects": [
    {
      "id": "project-1",
      "title": "Project Name",
      "badge": {
        "text": "AI-Powered",
        "color": "green"
      },
      "description": ["Description point 1", "Description point 2"],
      "link": "https://project-url.com",
      "linkText": "View Project"
    }
  ]
}
```

### Blogs (`blogs.json`)

Manage blog posts:
```json
{
  "blogs": [
    {
      "id": "1",
      "slug": "blog-url-slug",
      "title": "Blog Title",
      "excerpt": "Brief description",
      "date": "2024-12-15",
      "readTime": "8 min read",
      "tags": ["Node.js", "Performance"],
      "featured": true
    }
  ]
}
```

## 🔄 Updating Content

### For Local Development
1. Edit the JSON files in `content-api/`
2. Save the changes
3. Refresh your browser (changes may take a minute due to caching)

### For Production (GitHub)
1. Edit files in your `portfolio-content` repository
2. Commit and push changes:
   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```
3. Changes will be live immediately (considering cache revalidation time)

## 🎯 API Endpoints

When using GitHub, your content will be available at:

| Content | URL |
|---------|-----|
| Navigation | `https://raw.githubusercontent.com/USERNAME/portfolio-content/main/navigation.json` |
| About | `https://raw.githubusercontent.com/USERNAME/portfolio-content/main/about.json` |
| Projects | `https://raw.githubusercontent.com/USERNAME/portfolio-content/main/projects.json` |
| Blogs | `https://raw.githubusercontent.com/USERNAME/portfolio-content/main/blogs.json` |
| Pattern | `https://raw.githubusercontent.com/USERNAME/portfolio-content/main/patterns/pattern-name.mdx` |

## ⚙️ Configuration Options

### Cache Settings

The default cache revalidation is set to 1 hour (3600 seconds). To change this, edit `src/lib/api.ts`:

```typescript
const response = await fetch(url, {
  cache: 'force-cache',
  next: { revalidate: 3600 }, // Change this value
});
```

### Multiple Environments

You can use different content sources for different environments:

**.env.development:**
```env
NEXT_PUBLIC_CONTENT_API_URL=http://localhost:3000/content-api
```

**.env.production:**
```env
NEXT_PUBLIC_CONTENT_API_URL=https://raw.githubusercontent.com/USERNAME/portfolio-content/main
```

**.env.staging:**
```env
NEXT_PUBLIC_CONTENT_API_URL=https://raw.githubusercontent.com/USERNAME/portfolio-content-staging/main
```

## 🔍 Troubleshooting

### Content not loading
1. Check browser console for errors
2. Verify the `NEXT_PUBLIC_CONTENT_API_URL` is correct
3. Check that JSON files are valid (use a JSON validator)
4. Ensure GitHub repository is public

### CORS errors
- GitHub raw content should not have CORS issues
- If using a different hosting service, ensure CORS is properly configured

### Cache not updating
1. Clear browser cache
2. Wait for the revalidation period (default 1 hour)
3. For immediate updates, restart the development server

## 📝 Best Practices

1. **Always validate JSON** before committing changes
2. **Use meaningful commit messages** for content updates
3. **Test locally first** before pushing to production
4. **Keep backups** of your content repository
5. **Version control** your content changes through Git
6. **Use branches** for major content changes

## 🆘 Support

For issues or questions:
1. Check this guide first
2. Review the main README.md
3. Check the API implementation in `src/lib/api.ts`
4. Ensure all dependencies are installed

## 🎉 Benefits

✅ Separate content from code  
✅ Easy content updates without deployments  
✅ Multiple sites can share content  
✅ Version control for content  
✅ Can be managed by non-technical team members  
✅ Supports multiple environments  
✅ No database required  
✅ Fast and scalable  

---

Happy content managing! 🚀

