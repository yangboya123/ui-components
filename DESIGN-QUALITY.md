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
