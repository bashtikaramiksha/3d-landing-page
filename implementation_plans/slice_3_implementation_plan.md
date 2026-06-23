# Implementation Plan - Slice 3: Feature Orbit Animation

This plan details the implementation of an animated, glassmorphic feature orbit representing the 7 HRMS modules surrounding a central intelligence hub in the Hero section. We will use a lightweight CSS + React architecture to ensure high performance, perfect responsiveness, and zero dependency conflicts.

## User Review Required

> [!NOTE]
> Following your instruction, we will use a pure CSS + React architecture for this animation instead of React Three Fiber. This guarantees sub-millisecond load times, zero bundle bloat, and smooth rendering across mobile devices and older browsers.

> [!IMPORTANT]
> The orbit uses a dual-animation technique: the outer orbit container spins clockwise, while each bubble counter-spins counter-clockwise. This ensures that the bubbles rotate along a circular path while their icons and labels remain perfectly upright and legible to the user.

## Proposed Changes

### Components

#### [NEW] [FeatureOrbit.jsx](file:///d:/Projects/landing%20page/src/components/FeatureOrbit.jsx)
- Create a list of the 7 features with associated Lucide icons, custom gradient colors, and hover glowing states:
  1. GPS Attendance (Icon: `MapPin`, Color: Red/Orange)
  2. Face Verification (Icon: `Fingerprint`, Color: Cyan/Teal)
  3. Leave (Icon: `Calendar`, Color: Amber/Yellow)
  4. Payroll (Icon: `Coins`, Color: Emerald/Green)
  5. Sales Tracking (Icon: `TrendingUp`, Color: Rose/Pink)
  6. Route Map (Icon: `Compass`, Color: Blue/Indigo)
  7. Mobile App (Icon: `Smartphone`, Color: Purple/Violet)
- Position the bubbles around a 270px diameter orbit circle using trigonometry inside inline styling.
- Set up isolated CSS animations using an inline `<style>` tag:
  - `orbit-spin`: 360-degree rotation.
  - `orbit-spin-reverse`: -360-degree rotation.
  - `bubble-float`: Sinusoidal vertical translation (floating effect) with individual offsets.
- Handle state-based hover pausing: hovering over any bubble pauses the rotation to allow comfortable reading.
- Implement glassmorphic hover badges (tooltips) that slide out and fade in below each hovered bubble.

#### [MODIFY] [Hero.jsx](file:///d:/Projects/landing%20page/src/components/Hero.jsx)
- Import `<FeatureOrbit>` component.
- Replace the static central placeholder graphic (lines 79-95) inside the right visual column with the new `<FeatureOrbit>` component.
- Keep the outer card layout (window header, footer stats) and background blobs to maintain visual integrity and styling structure.

---

## Verification Plan

### Automated Tests
- Run `npm run build` to verify there are no syntax or bundler errors.

### Manual Verification
- Move cursor over individual bubbles and confirm that:
  - The rotation pauses.
  - The hovered bubble scales up by 20% and glows in its specific color.
  - A small glassmorphic capsule containing the label slides down and becomes visible.
- Check responsiveness across desktop, tablet, and mobile views.
