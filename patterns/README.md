# Design Patterns in JavaScript

This directory contains comprehensive MDX documentation for 23 essential design patterns in JavaScript, inspired by nan.fyi's interactive documentation style.

## 📁 Structure

```
content/patterns/
├── index.mdx                      # Main overview and navigation
├── README.md                      # This file
│
├── Behavioral Patterns (12)
│   ├── strategy.mdx
│   ├── observer.mdx
│   ├── chain-of-responsibility.mdx
│   ├── null-object.mdx
│   ├── iterator.mdx
│   ├── command.mdx
│   ├── memento.mdx
│   ├── template.mdx
│   ├── interpreter.mdx
│   ├── mediator.mdx
│   ├── state.mdx
│   └── visitor.mdx
│
├── Structural Patterns (7)
│   ├── decorator.mdx
│   ├── proxy.mdx
│   ├── composite.mdx
│   ├── adapter.mdx
│   ├── facade.mdx
│   ├── bridge.mdx
│   └── flyweight.mdx
│
└── Creational Patterns (4)
    ├── factory.mdx
    ├── abstract-factory.mdx
    ├── builder.mdx
    └── object-pool.mdx
```

## ✨ Features

Each pattern file includes:

- **YAML Frontmatter**: Title, category, tags, updated date, order
- **TL;DR**: One-line summary
- **Overview**: Pattern explanation
- **Problem It Solves**: When and why to use it
- **Real-world Analogy**: Relatable example
- **Implementation in JavaScript**: Complete working code
- **Step-by-Step Breakdown**: How it works
- **When to Use**: Pros and cons
- **Common Pitfalls**: What to avoid
- **In Interviews**: Common questions and answers
- **Related Patterns**: Connections to other patterns
- **Further Reading**: External resources
- **Interactive Examples**: Placeholder for `<CodePlayground>` components
- **Navigation Links**: Previous/Next pattern navigation

## 🎯 Categories

### Behavioral Patterns
Focus on communication between objects and responsibility distribution.

### Structural Patterns
Deal with object composition and relationships.

### Creational Patterns
Handle object creation mechanisms.

## 🚀 Usage in Next.js

### Option 1: MDX Pages (Recommended)
```tsx
// app/patterns/[slug]/page.tsx
import { getMDXComponent } from 'next-contentlayer/hooks';

export default function PatternPage({ params }) {
  const pattern = getPatternBySlug(params.slug);
  const MDXContent = getMDXComponent(pattern.body.code);
  return <MDXContent />;
}
```

### Option 2: Static Import
```tsx
import StrategyPattern from '@/content/patterns/strategy.mdx';

export default function Page() {
  return <StrategyPattern />;
}
```

### Option 3: Dynamic Rendering
```tsx
import fs from 'fs';
import { compileMDX } from 'next-mdx-remote/rsc';

async function getPattern(slug: string) {
  const source = fs.readFileSync(`content/patterns/${slug}.mdx`, 'utf8');
  return compileMDX({ source });
}
```

## 🎨 Styling

Each pattern uses consistent markdown structure:
- H1: Pattern name
- H2: Major sections
- Code blocks: JavaScript examples
- Tables: Comparison charts
- Blockquotes: Important notes

Add custom styling with:
```css
/* Pattern-specific styles */
.pattern-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; }
.pattern-card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem; }
```

## 🔧 Interactive Components

Replace placeholders with real components:

```jsx
// components/CodePlayground.tsx
export function CodePlayground({ code }: { code: string }) {
  return (
    <div className="code-playground">
      <LiveProvider code={code}>
        <LiveEditor />
        <LivePreview />
        <LiveError />
      </LiveProvider>
    </div>
  );
}
```

## 📝 Contributing

To add a new pattern:
1. Copy an existing MDX file as template
2. Update frontmatter (title, category, tags, order)
3. Fill in all sections
4. Add navigation links
5. Update `index.mdx` with new pattern

## 🔗 Integration with Existing Site

Update your existing `/design-patterns` page to link to these MDX files:

```tsx
// app/design-patterns/page.tsx
import Link from 'next/link';

export default function DesignPatternsPage() {
  return (
    <>
      <h1>Design Patterns</h1>
      <Link href="/patterns">View Interactive Documentation</Link>
      {/* Existing content */}
    </>
  );
}
```

## 📚 Learning Path

**Beginner**: Strategy → Factory → Decorator → Observer  
**Intermediate**: Adapter → Facade → Command → Composite  
**Advanced**: Abstract Factory → Chain of Responsibility → State → Visitor

## 🎓 Interview Prep

Most commonly asked patterns:
1. Singleton (not included - trivial in JS)
2. Factory & Abstract Factory
3. Observer (Pub-Sub)
4. Decorator
5. Strategy

## 📄 License

MIT - Feel free to use these patterns in your projects and teaching materials.

## 🙏 Acknowledgments

- Inspired by [nan.fyi](https://nan.fyi/database)
- Based on Gang of Four design patterns
- Examples adapted for modern JavaScript/TypeScript

---

**Need help?** Open an issue or reach out!

