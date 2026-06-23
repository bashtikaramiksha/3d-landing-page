# Implementation Plan - Slice 5: 3D Dashboard Preview Cards

This plan outlines the design and development of an interactive **Dashboard Preview** section. We will implement a high-fidelity Bento grid of glassmorphic widgets representing core SaaS modules (Attendance, Leave, Payroll, Sales, Routes) stylized with isometric 3D hover animations and custom SVG data graphics.

## User Review Required

> [!IMPORTANT]
> The widgets will utilize CSS 3D perspective transforms to float in space. Hovering over a card rotates it to face the viewer, scales it up, and activates custom glowing neon shadows matching its theme color.

> [!NOTE]
> All graphs, chart curves, progress bars, and map routes will be drawn procedurally using inline SVGs. This ensures high-performance rendering, crisp responsiveness, and precise color controls without adding third-party charting libraries.

## Proposed Changes

### Components

#### [NEW] [DashboardPreview.jsx](file:///d:/Projects/landing%20page/src/components/DashboardPreview.jsx)
- Create a Bento grid containing 5 glassmorphic dashboard widgets:
  1. **Attendance Analytics**: Spans 8 grid columns. Features a custom SVG bar chart showing weekly attendance stats, attendance rates (98.2%), and status alerts.
  2. **Leave Status**: Spans 4 grid columns. Features team capacity dials (84%), pending requests list with avatars, and status badges.
  3. **Payroll Summary**: Spans 4 grid columns. Features settlement volumes ($124.5k), timeline graphs, and a compliance checker.
  4. **Sales Tracking**: Spans 5 grid columns. Features field revenue graphs (smooth area curves with gradient fills) and sales target rings.
  5. **Route Map Preview**: Spans 3 grid columns. Features a mock vector delivery route connecting pulsing location nodes with dotted lines.
- Implement isometric 3D tilt classes on the cards using CSS:
  - Default skew: `rotateX(8deg) rotateY(-8deg) rotateZ(2deg) translateZ(0)`
  - Hover skew: `rotateX(0deg) rotateY(0deg) rotateZ(0deg) translateZ(10px) scale(1.03)`
- Add smooth transitions, glowing borders, and drop shadows to cards on hover.

### Integration

#### [MODIFY] [App.jsx](file:///d:/Projects/landing%20page/src/App.jsx)
- Import `<DashboardPreview>` component.
- Mount `<DashboardPreview>` below the `<ScrollStory>` section and above the `<Features>` section to create a natural transition from workflow story to live tool outputs.

---

## Verification Plan

### Automated Tests
- Run `npm run build` to confirm compilation.

### Manual Verification
- Check hover response on each Bento card: verify that cards rotate flat, glow, and hover smoothly.
- Test SVG scaling under responsive layouts (desktop grid columns collapsing into single lists on tablet/mobile screens).
- Confirm that the dark-futuristic styling and color highlights look premium.
