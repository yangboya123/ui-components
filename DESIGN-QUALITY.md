# Component design quality

This repository is a copy-and-paste component library for developers, not a gallery of arbitrary color swatches. A refined edition must illustrate a specific real interface task and still be usable on its own. Existing library structure, family groups and source variants remain intact.

## Public skill references applied
- [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design): choose the visual language from the component's real-world subject; prioritize hierarchy, readable typography, and one purposeful distinctive idea over generic decoration.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): applied the skill's written accessibility, interaction, performance, responsive, form and chart guidance, including its public quick-reference checklist. No external CLI is required by this project.
- [Ibelick UI Skills](https://github.com/ibelick/skills): applied the baseline-ui, fixing-motion-performance and fixing-accessibility guidance within the existing plain HTML/CSS/JS and React/Tailwind stack. Existing native controls are retained for keyboard behavior.

## Current direction
- Functional interfaces: a quiet neutral foundation, restrained semantic accent, strong information hierarchy, clear active states. The content establishes the surface: a security settings form, support index, observability chart, team presence, transfer queue or a receipt should not look like the same template.
- Motion communicates a state change. Use transform/opacity where possible, allow interruption, avoid unnecessary continuous loops, respect reduced motion.
- Reusable code: meaningful controls, real local state, no generic fallback animation masquerading as an action. Clearly identify mocked operation or sample data.
- Mobile: avoid clipping, allow wrap where appropriate, use meaningful labels, focus indicators, responsive widths and standard native behavior.
- Variants: consolidate colors, dimensions and visually equivalent styling within one family; introduce a separate edition only for a distinct composition or interaction.

## Review
Before merging a refined edition, test its primary action, disabled and edge states where applicable, keyboard and reduced-motion behavior, standalone copy behavior and fit at compact/mobile/desktop widths. For charts, present data values with text or accessible names, not color alone. For visual polish, inspect an actual screenshot and reject repetitive hierarchy or ornamental copy. The automated full-preview and visual audits are functional/render checks, not a subjective certification of design quality.

## Skill-led pass
Added 12 distinct editions to existing families: password requirements, precision exposure, interface comparison, native FAQ disclosure, breadcrumbs, member presence, inbox triage, keyboard command search, downloadable sample receipt, local transfer queue, incident heat matrix and latency trend. They are prioritized in the existing gallery and the Refined style filter; older variants are preserved. The browser audit includes specific interaction assertions.

## Whole-catalog craft pass

The component-craft module applies the written skill standards to every exported HTML design, in both the gallery preview and copied standalone source. It reads each component's existing CSS and category; it is not a common visual skin or a color generator. Eight role-specific profiles cover control, form, media, data, navigation, feedback, page-section and effect surfaces. It preserves intentionally authored geometry and effects, reviews contrast pairs and readable static text, corrects excessive generic elevations and unnecessary blur, improves dense panel widths and small interaction targets where appropriate, and scopes focus/typographic rules to the individual example. Looping CSS effects pause off screen and resume when visible. Reduced-motion and explicit animation behavior remain intact.

The same audit reviews all 62 React source files. Where tiny text was found, label sizes were improved in the source, built preview, embedded examples and generated documentation together. Components that already meet the checked floor are not unnecessarily rewritten.

The static catalog check covers every source template and design (including the 59 individually refined editions (10 Featured)). The full browser regression verifies the craft pass actually reaches all rendered standalone HTML, and records declaration changes by type. These checks do not claim that every component has received a bespoke design-director critique or that sample interactions connect to a real backend.
