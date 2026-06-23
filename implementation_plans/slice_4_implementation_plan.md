# Implementation Plan - Slice 4: Scroll Story Section

This plan outlines the design and implementation of a scroll-based storytelling section detailing the **Employee Attendance Flow**. As the user scrolls through the narrative steps, a sticky, glassmorphic visual panel dynamically renders corresponding mobile screens and live dashboards showing the process in action.

## User Review Required

> [!NOTE]
> The scrolling narrative blocks will use `IntersectionObserver` to trigger updates. When a story block crosses the center horizontal threshold of the viewport, the sticky graphic smoothly switches to display that step's custom visual state.

> [!IMPORTANT]
> The visual side mimics a futuristic glassmorphic mobile phone and manager desktop dashboard, incorporating active vector grids, pulse locations, and animated indicator states.

## Proposed Changes

### Components

#### [NEW] [ScrollStory.jsx](file:///d:/Projects/landing%20page/src/components/ScrollStory.jsx)
- Define a list of the 6 steps of the employee attendance flow:
  1. **Employee Login**: Secure credential verification on the mobile terminal.
  2. **GPS Validation**: Location confirmation comparing coordinates to the geofence perimeter.
  3. **Face Scan**: Neural faceprint match checking to verify the worker's presence.
  4. **Punch In/Out**: Success feedback loop generating the blockchain ledger timestamp.
  5. **Manager Dashboard**: Live reporting notifications and presence state switches.
  6. **Payroll Ledger**: Automated wage logging and real-time compliance compiler.
- Structure a two-column layout:
  - **Left Column**: Sequential narrative blocks. Each block has substantial vertical padding to allow clean scrolling pacing.
  - **Right Column**: A sticky viewport frame containing the animated "device mockup".
- Implement `IntersectionObserver` hooks to track which step is active.
- Develop dynamic render states inside the mock device mockup corresponding to the active step:
  - Login screen form, map locator pin, camera face-overlay guide, checkmark ledger punch, team activity streams, and accumulating paycheck counters.

### Integration

#### [MODIFY] [App.jsx](file:///d:/Projects/landing%20page/src/App.jsx)
- Import `<ScrollStory>` component.
- Render `<ScrollStory>` between the `<Hero>` and `<Features>` sections, creating a cohesive storytelling flow.

---

## Verification Plan

### Automated Tests
- Run `npm run build` to confirm compilation.

### Manual Verification
- Scroll down the page and check that:
  - The phone mockup becomes sticky at the top of the viewport.
  - Visual layouts inside the mockup transition smoothly with CSS opacity and translation as text blocks pass by.
  - The geofence circles pulse, face-scanner grids scan, and statistics count up on active steps.
- Test mobile viewports to verify columns stack cleanly and readability is maintained.
