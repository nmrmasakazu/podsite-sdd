# PodSite Constitution

## Core Principles

### I. Static-First
All content must be statically generated at build time. No server-side rendering or client-side data fetching required for core functionality. Assets must be optimized for delivery via CDN.

### II. Performance Standards
Pages must load in under 3 seconds on 3G connections. Images optimized with appropriate formats (WebP, AVIF fallbacks). Core Web Vitals must meet Google's "Good" thresholds.

### III. Accessibility Compliance
WCAG 2.1 Level AA compliance mandatory for all pages. Semantic HTML structure required. Keyboard navigation and screen reader compatibility verified.

### IV. Mobile-First Design
Responsive design starting from mobile viewports (320px+). Touch-friendly interface elements (44px minimum touch targets). Progressive enhancement from base mobile experience.

### V. Content Management
Content stored in version-controlled formats (Markdown, JSON, YAML). Clear separation between content and presentation. Content structure documented and validated.

## Technical Constraints

- Static site generators only (no server dependencies)
- Standard web technologies: HTML5, CSS3, JavaScript (ES2019+)
- CDN-compatible asset structure
- Build process must be reproducible and automated
- Maximum bundle size: 100KB initial JavaScript

## Deployment Requirements

- Automated deployment from main branch
- Build artifacts versioned and backed up
- Rollback capability within 5 minutes
- HTTPS enforced for all traffic
- Environment-specific configurations supported

## Governance

Constitution supersedes all development practices. All changes must maintain static site compatibility. Performance budgets are non-negotiable. Accessibility testing required before deployment.

**Version**: 1.0.0 | **Ratified**: 2026-01-01 | **Last Amended**: 2026-01-01
