# Changelog

All notable changes to the content will be documented in this file.

## [1.0.0] - 2024-10-28

### Added
- Initial headless CMS setup
- Navigation configuration (`navigation.json`)
- About section content (`about.json`)
- Projects showcase data (`projects.json`)
- Blog metadata (`blogs.json`)
- Design patterns MDX files (`patterns/`)
- Documentation (README, SETUP, QUICK-START)
- JSON validation script
- GitHub Actions workflow for validation

### Structure
```
content-api/
├── .github/workflows/validate.yml
├── scripts/validate.js
├── navigation.json
├── about.json
├── projects.json
├── blogs.json
├── patterns/
│   ├── abstract-factory.mdx
│   ├── adapter.mdx
│   └── ... (more patterns)
├── README.md
├── SETUP.md
├── QUICK-START.md
└── CHANGELOG.md
```

## How to Document Changes

When you update content, add an entry here:

```markdown
## [Version] - Date

### Added
- New content or files

### Changed
- Modified content

### Removed
- Deleted content
```

### Example:

```markdown
## [1.1.0] - 2024-11-01

### Added
- New blog post: "Advanced React Patterns"
- New project: "AI Chat Bot"

### Changed
- Updated about section with new skills
- Modified navigation to include blog link

### Removed
- Deprecated project: "Old Portfolio"
```

