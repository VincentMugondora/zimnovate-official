# Portfolio Projects

This directory contains all portfolio case studies for the Grantee Convening 2026 website.

## How to Add a New Project

1. Create a new `.md` file in this directory with a unique slug name (e.g., `my-project.md`)

2. Copy this template and fill in your project details:

```markdown
---
title: "Your Project Title"
subtitle: "A brief one-sentence description of the project"
client: "Client Name"
services: "Service 1, Service 2, Service 3"
year: "2024"
category: "Branding & UI/UX"
heroImage: "https://images.unsplash.com/photo-XXXXX?w=1600&h=900&fit=crop&auto=format&q=80"
featured: false
order: 5
challenge:
  intro: "First paragraph describing the challenge..."
  detail: "Second paragraph with more details about the challenge..."
process:
  - step: "01"
    icon: "search"
    title: "Discovery"
    description: "Description of the discovery phase..."
  - step: "02"
    icon: "design_services"
    title: "Design"
    description: "Description of the design phase..."
  - step: "03"
    icon: "code_blocks"
    title: "Development"
    description: "Description of the development phase..."
impact:
  description: "Description of the results and impact of the project..."
  metrics:
    - value: "150%"
      label: "Increase in Conversions"
    - value: "50%"
      label: "Faster Load Time"
brief:
  - "First paragraph of the project brief..."
  - "Second paragraph of the project brief..."
---
```

## Field Descriptions

- **title**: Main project title (required)
- **subtitle**: Short description shown on portfolio listing (required)
- **client**: Client company name (required)
- **services**: Comma-separated list of services provided (required)
- **year**: Project year (required)
- **category**: Project category badge (required)
- **heroImage**: URL to hero image (1600x900 recommended) (required)
- **featured**: Set to `true` to show as large featured project (only one should be featured)
- **order**: Number to control display order (lower numbers first)
- **challenge.intro**: First challenge paragraph
- **challenge.detail**: Second challenge paragraph
- **process**: Array of 3 process steps with icons (`search`, `design_services`, or `code_blocks`)
- **impact.description**: Results description
- **impact.metrics**: Array of metric objects with value and label
- **brief**: Array of 2 paragraphs for project brief section

## Available Icons

For the process steps, you can use:
- `search` - Magnifying glass icon
- `design_services` - Design tools icon
- `code_blocks` - Code brackets icon

## Tips

1. **Images**: Use high-quality images (1600x900 for hero, 800x600 for cards)
2. **Order**: Use order numbers with gaps (1, 5, 10, 15) so you can easily insert new projects later
3. **Featured**: Only set one project as `featured: true`
4. **Metrics**: Keep metric values short (e.g., "150%", "10K+", "2x")
5. **Brief**: Each paragraph should be 2-3 sentences

## Example

See `zevstot.md` for a complete working example.

## After Adding

1. Save your `.md` file
2. Restart the dev server
3. Your project will automatically appear at `/portfolio/your-file-name/`
