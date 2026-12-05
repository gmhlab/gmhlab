# Module tile illustrations

`reference.png` is the style the dashboard's module tiles are drawn after
(supplied 2026-12-05): flat figures, a speech bubble, misty hills and a low
sun, blues on the left warming into Buff on the right, fine grain.

The tiles themselves are not image files. They are SVG scenes in
`packages/blocks/src/shared/scenes.tsx` (`Scene`), coloured
only from the tokens' fixed palette, and each module record picks one with
`scene` in `src/content/dashboard-modules.ts`.
