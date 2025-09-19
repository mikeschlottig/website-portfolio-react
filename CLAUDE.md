# CLAUDE.md - Website Portfolio React Project

## 🎯 LEVERAGE AI Development Principles

### Core Development Philosophy
**Constraint-led, Architecture and Spec-driven Development**

1. **Define All Types First**
   - Complete TypeScript interface definitions before implementation
   - Strict type checking with no `any` types allowed
   - Comprehensive data models and API contracts

2. **Implement Full Testing Procedures**
   - Unit tests for all components and utilities
   - Integration tests for user journeys
   - End-to-end testing before deployment
   - Visual regression testing for UI components

3. **User Journeys Before Coding**
   - Map complete user flows and interactions
   - Define acceptance criteria for each feature
   - Create wireframes and component specifications
   - Validate user experience before implementation

### Project Architecture

#### Technology Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **Deployment**: Cloudflare Pages
- **Contact Form**: Separate API endpoints (non-conflicting)

#### Component Structure
```
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── PortfolioGrid.tsx
│   ├── PortfolioCard.tsx
│   ├── FilterTabs.tsx
│   ├── ContactForm.tsx
│   └── Footer.tsx
├── data/
│   └── projects.ts
├── types/
│   └── index.ts
├── hooks/
│   └── usePortfolioFilter.ts
└── utils/
    └── api.ts
```

#### Data Models
- Project interface with complete type definitions
- Category filtering system
- Contact form data structures
- API response types

### Contact Form Requirements
- **CRITICAL**: Must NOT conflict with existing website API
- Use unique endpoint paths (e.g., `/api/portfolio-contact`)
- Separate KV namespace for contact storage
- Independent email automation system

### Testing Strategy
1. **Component Testing**: Jest + React Testing Library
2. **Visual Testing**: Storybook + Chromatic
3. **E2E Testing**: Playwright for user journeys
4. **Performance Testing**: Lighthouse CI integration

### Quality Gates
- TypeScript strict mode (no errors)
- ESLint + Prettier compliance
- 100% test coverage for business logic
- Performance score > 90
- Accessibility compliance (WCAG 2.1)

## Project Status
- ✅ Repository created: website-portfolio-react
- ✅ React + TypeScript + Tailwind setup
- ✅ 14 projects data extracted and typed
- 🔄 Component implementation in progress
- ⏳ Contact form with unique endpoints
- ⏳ Cloudflare Pages deployment
- ⏳ Full testing suite implementation

## Notes
- Original HTML converted to React component architecture
- All 14 projects confirmed and included
- Modern development practices with constraint-led approach
- Architecture-first, implementation-second methodology