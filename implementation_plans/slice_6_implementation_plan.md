# Implementation Plan - Slice 6: Sales Tracking 3D Map Section

This plan outlines the design and implementation of a **Sales Tracking 3D Map** section. We will build a holographic, isometrically tilted control board grid displaying live agent routing, real-time path progress, a manager view terminal, and a route-completion loop.

## User Review Required

> [!IMPORTANT]
> The map deck will use CSS 3D perspective transforms (`rotateX(50deg) rotateY(0deg) rotateZ(-25deg)`) to render an abstract city routing network. It will look like a glowing sci-fi holographic projection table.

> [!NOTE]
> To animate the employee dot smoothly along a curved routing trail, we will use a React-state loop combined with SVG coordinates, ensuring consistent tracking across all browsers and screens.

## Proposed Changes

### Components

#### [NEW] [SalesTrackerMap.jsx](file:///d:/Projects/landing%20page/src/components/SalesTrackerMap.jsx)
- Set up a dashboard-style, split-pane layout:
  - **Left Pane (Manager Control Panel)**: A glassmorphic card showing active field agent lists, current dispatcher telemetry (Speed, Fuel, Accrued Payout, Status: In-Transit), and a live notification logger.
  - **Right Pane (3D Holographic Map Table)**: An isometric grid board inside a 3D perspective container.
- Build the 3D Holographic Map:
  - Background grid overlays.
  - Custom SVG drawing route lines with neon glows.
  - A moving employee beacon dot (glowing blue beacon + avatar) that slides smoothly along the path from Start Hub to Customer Client B.
  - Interactive destination target that pulses with a green checkmark and "Route Completed!" flag when the agent beacon arrives.
  - Automatically resets and repeats the tracking loop every 12 seconds to keep the landing page alive.

### Integration

#### [MODIFY] [App.jsx](file:///d:/Projects/landing%20page/src/App.jsx)
- Import `<SalesTrackerMap>` component.
- Render `<SalesTrackerMap>` below the `<DashboardPreview>` section and above the `<Features>` section, expanding our SaaS capability walkthrough logically.

---

## Verification Plan

### Automated Tests
- Run `npm run build` to confirm compilation.

### Manual Verification
- Validate the route completed animation sequence:
  - Beacon starts at Hub Node, moves along the path.
  - Reaches Customer Node, triggers checkmark card, updates Manager panel to "Completed".
  - Resets loop successfully.
- Check responsiveness: columns should collapse on mobile to display the map and dashboard in a stacked layout.
- Confirm neon glows and skews look premium.
