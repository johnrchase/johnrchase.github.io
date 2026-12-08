# Vector Field Lab v1.3

Copyright 2026 John Chase. Made with help from ChatGPT.

Open `index.html` in a modern browser, or upload the `vector-field-lab` folder to a static website such as GitHub Pages. No build step or external libraries are needed.

## Using the lab

- Expand/collapse sidebar sections using the triangle. Click an eye to independently show/hide its tool's visualizations; settings survive visibility changes.
- Field & domain: choose a labeled preset or enter component expressions, set independent x/y/z bounds, and Apply.
- Field appearance: choose arrows, magnitude coloring/length, transparency, numeric or slider density/scale, plane slices, or curl arrows.
- Flow: particles respawn over time (preferentially on inflow faces), including for sinks. Enable streamlines and/or duck-shaped particles.
- Probe/duck controls are in Flow. Drag the free probe in the viewing plane, or use the coordinate dock. The path and surface panels can independently request a constraint (only one active at a time). A constrained probe snaps to the actual parametrization; in screen projection several points may overlap, so dragging may switch between visible branches. Dropping a duck releases the constraint.
- Work & line integrals: add, remove, hide, and reverse paths. Compare paths creates straight, corner and bowed paths with linked endpoints. Custom parametric curves are used as entered when shared endpoints are off; when on, a linear endpoint correction enforces A and B. Closed loops return to A. Toggle field/tangent arrows, signed contribution coloring, and traversal. Known preset potentials are compared when requested.
- Surface & integral theorems: select flux, Stokes, or Divergence. Normals and surface field vectors use shared sample points. For Stokes, warp changes the shared boundary; interior deformation leaves it fixed. The optional reference mesh spans the same boundary. Closed cylinders have height 2r; cube radius means half the side length.
- Drag empty space to orbit; Shift/right-drag to pan; scroll to zoom. Top/front/side views and fullscreen are available. Share links capture the current settings.

## Numerical notes

All calculations are approximate: centered numerical derivatives, midpoint quadrature, and RK4 particle integration. Increase resolution when comparing integrals. The integral theorems require suitable smoothness and orientation; a numerical match alone is not a proof. The inverse-square preset is conservative off the origin but singular there. Particle respawning is a visualization technique rather than a physical creation of fluid.

## Version history

- 1.3: unified multi-path work tool, constrained draggable path/surface probe, flow-integrated free probe/duck controls, viewport toolbar, and independently scrolling sidebar.

- 1.2: corrected camera handedness, depth convention, side view, and probe-drag inverse. Top views look from +z, front from -y, and side from +x; mathematical cross products and integrals are unchanged.

- 1.1: independent collapsible tool panels and eyes, compact readouts, draggable probe and coordinate sliders, asymmetric domains, direct arrow scale/density, transparency, axis labels, conservative preset labels, replenishing duck/particle clouds, co-located surface arrows/normals, and independently warped Stokes boundary.
- 1.0: initial six-mode vector calculus lab.
