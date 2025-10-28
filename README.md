# Portfolio Content API

This repository contains all the content for the portfolio website in a headless CMS structure.

## Structure

```
content-api/
├── navigation.json      # Navigation menu items
├── about.json          # About section content
├── projects.json       # Projects data
├── blogs.json          # Blog metadata
├── patterns/           # Design patterns MDX files
└── README.md
```

## Usage

### Hosting on GitHub

1. Create a new repository: `portfolio-content`
2. Push this `content-api` folder contents to the repository
3. Enable GitHub Pages or use raw content URLs

### API Endpoints

When hosted on GitHub, access content via raw URLs:

```
https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main/navigation.json
https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main/about.json
https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main/projects.json
https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main/blogs.json
```

### Environment Variables

In your portfolio application, set:

```env
NEXT_PUBLIC_CONTENT_API_URL=https://raw.githubusercontent.com/YOUR_USERNAME/portfolio-content/main
```

## Data Format

### navigation.json
Contains brand and navigation links configuration.

### about.json
Contains about section text, achievements, and social links.

### projects.json
Contains featured projects with descriptions, badges, and links.

### blogs.json
Contains blog metadata with references to full content markdown files.

### patterns/
Contains MDX files for design patterns documentation.

## Updating Content

1. Edit the JSON files in this repository
2. Commit and push changes
3. The portfolio will automatically fetch the latest content
4. No deployment needed for the main application

## Benefits

- ✅ Separate content from code
- ✅ Easy content updates without code changes
- ✅ Multiple sites can use the same content
- ✅ Version control for content
- ✅ Can be managed by non-technical team members
- ✅ Supports multiple environments (dev, staging, prod)

# portfolio-cms
