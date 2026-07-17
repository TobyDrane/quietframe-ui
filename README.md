# Quietframe UI

A reusable React component library for quiet, native-feeling content libraries and AI workspaces. Quietframe translates the visual language of macOS note tools into semantic tokens and composable components rather than one fixed application shell.

## What is included

- Light and dark themes tuned independently with CSS custom properties.
- Tailwind CSS v4 output with no Tailwind setup required in consuming projects.
- Accessible Radix-backed tooltips, menus, scrolling regions, and focus behavior.
- Foundational controls: buttons, icon buttons, badges, pills, avatars, attachments, and window controls.
- Forms: text fields, textarea, select, checkbox, radio groups, switches, field messages, and numeric steppers.
- Overlays: accessible modal dialogs, dropdown menus, checkable actions, keyboard shortcuts, and nested submenus.
- Navigation: tabs, breadcrumbs, pagination, accordions, workflow steppers, and the library sidebar.
- Feedback and system states: alerts, toasts, progress, skeletons, empty states, and separators.
- General data surfaces: cards, typography primitives, and responsive tables.
- Application navigation: library sidebar, folders, nested items, counters, notifications, and recents.
- Content library: note cards, new-note cards, grouped sections, and responsive grids.
- AI workspace: prompt cards, linked references, responses, model picker, attachments, and composer.
- Responsive three-pane workspace shell matching the reference composition.
- One consolidated Storybook component catalogue plus composed dashboard, triage, research, and writing examples.
- Storybook accessibility checks and story-based browser tests.

## Development

```bash
pnpm install
pnpm storybook
```

Storybook runs on `http://localhost:6006`.

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Consume from another project

Until the package is published, add it through a workspace or local path:

```json
{
  "dependencies": {
    "@quietframe/ui": "workspace:*"
  }
}
```

Import the built styles once near the root of your application:

```tsx
import '@quietframe/ui/styles.css'
import { Button, NoteCard, ThemeProvider } from '@quietframe/ui'

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Button variant="accent">Create note</Button>
      <NoteCard
        title="Project ideas"
        body="A quiet place to collect early thinking."
        timestamp="Just now"
      />
    </ThemeProvider>
  )
}
```

## Theming

`ThemeProvider` supports `light`, `dark`, and `system`. It stores the user choice and applies `data-theme` to the document root so portalled menus inherit the correct theme.

Every component consumes semantic variables. Override these variables in a product theme instead of editing component markup:

```css
[data-theme='light'] {
  --qf-accent: #635bff;
  --qf-folder: #ff8a00;
  --qf-radius-lg: 16px;
}

[data-theme='dark'] {
  --qf-accent: #918cff;
}
```

The full token set is documented under **Foundations / Design tokens** in Storybook.

## Package structure

```text
src/
  components/
    assistant/    AI sidecar and model selection
    library/      note cards, grids, grouped sections
    navigation/   sidebar and nested navigation
    primitives/   controls and status elements
    shell/        responsive workspace composition
    theme/        theme context and toggle
  examples/       dashboard and composed UX pattern examples
  lib/            shared utilities
  stories/        Storybook documentation and examples
  styles/         semantic tokens and generated Tailwind source
```

## Design principles

1. **Quiet density** — useful information remains visible without oversized controls or ornamental cards.
2. **Stable spatial context** — navigation, content, and assistant each occupy predictable regions.
3. **Soft hierarchy** — tone, spacing, and subtle borders do more work than heavy shadows.
4. **Semantic color** — folder orange, AI blue, warning yellow, and destructive red are reserved for meaning.
5. **Composition before templates** — exported pieces can be rearranged for different products without forking the library.

## Storybook map

- **Components / All components** — every public visual building block on one page, including live overlay and menu interactions.
- **Examples / Dashboard** — the original notes workspace composition in light and dark themes.
- **Examples / Inbox triage** — prioritisation, status and AI-assisted reply planning.
- **Examples / Research synthesis** — cross-source themes, evidence and assistant synthesis.
- **Examples / Focused writing** — document editing with a persistent rewriting sidecar.
