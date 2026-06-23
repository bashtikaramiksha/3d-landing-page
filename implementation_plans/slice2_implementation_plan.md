# Implementation Plan - Slice 2: Hero Section with 3D Laptop

This plan details the integration of a React Three Fiber (R3F) canvas inside the Hero section. We will replace the static dashboard mockup with an interactive 3D scene featuring a procedurally modeled floating laptop that reacts to mouse movement.

## User Review Required

> [!WARNING]
> Since we are running React 19, installing `@react-three/fiber` and `@react-three/drei` may require the `--legacy-peer-deps` flag to bypass package metadata peer warnings.

> [!IMPORTANT]
> The 3D scene will feature custom lighting (a mix of blue/purple spotlights and ambient fill) and a smooth mouse-follow parallax effect, which interpolates the laptop's rotation based on the cursor position for a premium, interactive user experience.

## Proposed Changes

### Dependencies

#### [MODIFY] [package.json](file:///d:/Projects/landing%20page/package.json)
- Add `three`, `@react-three/fiber`, and `@react-three/drei` dependencies.

### 3D Component Implementation

#### [NEW] [Laptop3D.jsx](file:///d:/Projects/landing%20page/src/components/Laptop3D.jsx)
- Procedurally model a laptop using basic Three.js shapes:
  - Base: Thin metallic box.
  - Screen: Angle-tilted box with a glowing blue/purple emissive material screen surface.
  - Hinge: Small metallic cylinder connecting the base and screen.
  - Trackpad: Subtle dark rectangular overlay on the base.
- Implement floating animations (using `useFrame` and `Math.sin`).
- Interpolate (lerp) the laptop's rotation using the R3F `state.pointer` coordinates to create a smooth mouse-follow parallax effect.

#### [NEW] [Scene3D.jsx](file:///d:/Projects/landing%20page/src/components/Scene3D.jsx)
- Set up the R3F `<Canvas>` container.
- Configure camera properties (FOV, positioning).
- Configure ambient, point, and spotlights with a blue/purple color profile.
- Render the `<Laptop3D>` model at the center.

### Integration

#### [MODIFY] [Hero.jsx](file:///d:/Projects/landing%20page/src/components/Hero.jsx)
- Import the `<Scene3D>` component.
- Replace the static mockup dashboard container in the right column with the 3D `<Scene3D>` canvas.
- Ensure the canvas is responsive, resizing correctly from mobile viewports to desktop wide-screens.

---

## Verification Plan

### Automated Tests
- Build verification via `npm run build`.

### Manual Verification
- Check console output for Three.js/R3F render warnings.
- Interact with the page and verify that moving the cursor rotates the 3D laptop.
- Confirm the floating physics and blue/purple lighting match the design guidelines.
