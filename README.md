# Engine Duniya

## Don't just learn engines. Think like one.
A personal machine room built for Mohd Sohail Baig, and a sibling to **Machine Duniya**. Mobile-first, blueprint-inspired, dependency-free HTML/CSS/JavaScript.

## Explore
- **Seven animated cutaways:** four-stroke petrol, two-stroke petrol, four-stroke diesel, Wankel rotary, turbofan, single-acting steam engine, and permanent-magnet electric motor.
- Independent throttle, smoothly eased RPM, 5% slow motion, pause, X-ray/solid view, reference angle and counters.
- **Turn the shaft by hand** with the angle slider. Tap a stage to freeze it. Tap a part in the drawing or its accessible name button to find out what it does and why it exists.
- Live, qualitative **pressure-volume loops** for piston engines. The marker follows cylinder volume and idealized pressure.
- A **16-checkpoint Journey**, a complete Engine Basics reference, and a seven-engine field guide.
- A cause-and-effect workbench for force/lever arm/torque/power, gear ratios, axial stress and factor of safety.
- **Compare two engines** independently, including their energy paths, stages and trade-offs.
- **15-question quiz**, explanations for every answer, saved score and reset control.
- Searchable **26-term glossary**.
- Four saved blueprint themes and opt-in RPM-linked synthesized hum. Sound starts only after a tap; it is silent when paused.

## Run or extend
Open index.html in a current browser. No build tools, packages, API keys, accounts, fonts or remote assets. Keep all three app files together. To run offline, download the repository and open index.html; this is not a service-worker installable PWA.

### File map
- index.html: semantic shell, navigation and hero.
- styles.css: responsive blueprint theme, layout and focus styles.
- app.js: commented teaching data, canvas primitives, Lab renderer, controls, course, Journey, quiz, glossary and storage.
- README.md: this guide.

The engines object is the source of engine stages, explanations, parts and lessons. Each Lab instance owns its controls and playback state. The piston, rotary, jet and motor methods draw distinct machine schematics. The pv method draws normalized idealized loops. The animation loop integrates shaft angle from RPM and elapsed time. Course, question and glossary content are plain data structures.

### Controls
1. Start in slow motion. Choose a machine and inspect its stages.
2. Drag the hand-crank slider: playback pauses at the selected shaft angle.
3. Tap a named part or the drawing. The nearest labelled part is explained.
4. Resume, change throttle, or toggle X-ray to compare the exterior with the mechanism.
5. Follow Journey and use the workbench. Mark a checkpoint only after trying it and explaining it in your own words.
6. Use Quiz to find ideas to revisit.

## Teaching assumptions and limits
These are **learning schematics, not engineering design or performance tools**. Valve timing, cam contact, combustion, rotor seals and component shapes are simplified. Normal-speed fast rotation can alias on a screen; slow mode is for study.

- Four-stroke petrol/diesel: 720 shaft degrees per cycle; schematic camshaft speed is half crankshaft speed.
- Two-stroke: crankcase-scavenged port-controlled petrol teaching model; processes overlap.
- Wankel: 1080 output-shaft degrees per rotor revolution/reference face cycle. Other faces work simultaneously. The drawn rotor profile is simplified.
- Turbofan: all flow stages operate continuously. The highlighted sequence and **tour** count are learning aids, not discrete physical combustion cycles. Real multi-spool speeds differ.
- Steam: single-acting model with external boiler, admission, cutoff/expansion and flywheel-driven exhaust return. Not a double-acting engine.
- Motor: illustrative permanent-magnet motor with sequential stator fields; rotations are counted, not combustion cycles.
- PV axes are relative, pressure laws are normalized idealizations, and no measured power or efficiency can be read from them.
- Workshop equations assume ideal leverage/gears and simple axial loading. The 200 MPa strength is illustrative. Real design must check fatigue, thermal effects, defects, concentrations and uncertainty.

Journey completion is self-reported practice, **not a certification or guarantee of mastery**. Hum is synthesized illustration, not a real engine recording.

## Accessibility and privacy
Keyboard-focusable buttons and sliders; named canvas images plus equivalent part buttons; responsive stacked comparison on phones; reduced-motion preference starts playback paused. Automatic stage text avoids flooding screen readers. No analytics, server calls or tracking. Themes, selected engine, Journey progress and quiz answers stay in this browser's localStorage; clearing site data clears them. Storage errors degrade gracefully.

## Extension ideas
1. Adjustable bore, stroke and rod length with consistent dimension annotations.
2. A carefully validated ideal Otto/Diesel cycle calculator and quantitative PV plot.
3. Real cam lift curves, valve overlap and more realistic Wankel seals.
4. Hindi/English lessons and narrated accessibility mode.
5. Gear-train and stress experiments with free-body diagrams.
6. Scenario quizzes and optional mastery checks between Journey chapters.
7. A service worker for installable offline use.

## Deployment
GitHub Pages: deploy from the main branch, root folder. Relative file paths keep the app compatible with the /engine-duniya/ project URL.
