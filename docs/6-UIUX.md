# 6. UI / UX

## Purpose
Standards for styling, layout, accessibility, and component composition.

## Styling
- Global tokens in src/styles.scss
- Component SCSS is locally scoped
- Prefer utility classes for spacing/typography
- Future: Bulma or Tailwind integration

## Icons
- Use Lucide Angular
- Import only needed icons per component

## Accessibility
- Keyboard navigable components
- Color contrast ≥ WCAG AA
- Semantic HTML structure
- ARIA only when semantics are insufficient

## Layout
- Mobile-first responsive design
- Avoid fixed heights; prefer intrinsic sizing
- Use CSS grid/flex for adaptive layouts
