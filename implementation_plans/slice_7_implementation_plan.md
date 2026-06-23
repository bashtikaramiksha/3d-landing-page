# Implementation Plan - Slice 7: Mobile App Preview Section

This plan outlines the design and implementation of the **Mobile App Preview** section. We will build an interactive showcase featuring a 3D-angled mobile phone mockup. Users can click or hover through 5 preview tabs to instantly transition the screen to show different mobile workflows: Punch In/Out, GPS permissions, biometric Face Scanning, Leave Requests, and digital Payslips.

## User Review Required

> [!IMPORTANT]
> The mobile phone frame will use a custom CSS 3D skew layout (`rotateX(10deg) rotateY(-15deg) rotateZ(5deg)`) to float as a 3D object on the screen. Selecting a different tab triggers a brief "shake/tilt" transition on the phone to give a tactile physical rotation response.

> [!NOTE]
> The screens inside the mobile mockup will contain detailed SVG vector layouts representing actual app pages.

## Proposed Changes

### Components

#### [NEW] [MobileAppPreview.jsx](file:///d:/Projects/landing%20page/src/components/MobileAppPreview.jsx)
- Set up a clean split-column showcase:
  - **Left Column**: 5 detailed text selector tabs (tabs display custom icons, taglines, and descriptions).
  - **Right Column**: The 3D-skewed mobile phone frame.
- Implement the 5 selectable mobile screens inside the phone container:
  1. **Punch In/Out**: Pulsing round "PUNCH" action key and elapsed shift timers.
  2. **GPS Authorization**: Mock system permissions dialogue box asking for location approval over map backgrounds.
  3. **Biometric Face Scan**: Neural biometric mesh coordinates overlays and scanning laser lines.
  4. **Leave Request Form**: Form fields indicating leave types, dates, and submit buttons.
  5. **Payslip Stub View**: Glassmorphic invoice pay stub indicating salary breakdown ($2,840.50) and download PDF buttons.
- Connect hover and click handlers to selectors: hovering over any tab immediately updates the active mobile screen.

### Integration

#### [MODIFY] [App.jsx](file:///d:/Projects/landing%20page/src/App.jsx)
- Import `<MobileAppPreview>` component.
- Mount `<MobileAppPreview>` below `<SalesTrackerMap>` and above `<Features>`.

---

## Verification Plan

### Automated Tests
- Verify project compilation using `npm run build`.

### Manual Verification
- Verify screen transitions by hovering over different tabs on the left.
- Confirm the 3D phone tilts correctly, and that the glow backdrops adapt colors based on the active selection.
- Validate mobile responsiveness: columns should collapse on tablet/mobile screens.
