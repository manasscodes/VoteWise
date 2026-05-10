# VoteWise — UI Context

## Design Philosophy
- Typography-first. Content is the UI.
- Feels like Linear or Vercel dashboard
- NOT a government website. No flags, no tricolor borders.
- Minimal. Every element earns its place.

## Design Tokens (set in tailwind.config.js)
| Token       | Value    | Use                        |
|-------------|----------|----------------------------|
| bg-base     | #0F0F0F  | page background            |
| bg-card     | #1A1A1A  | cards, panels              |
| border      | #2A2A2A  | all borders                |
| accent      | #FF6B00  | active states, CTAs, icons |
| text-white  | #FFFFFF  | headings, labels           |
| text-muted  | #888888  | descriptions, hints        |

## Typography
- Font: Inter (Google Fonts)
- Headings: font-semibold, tracking-tight
- Body: text-sm, text-muted
- No text-xs except badges/labels

## Component Patterns

### Navbar
- Full width, bg-card, border-b border-subtle
- Logo left ("VoteWise" in white, dot in accent color)
- 4 tabs right: Timeline | Voter Guide | Ask | Quiz
- Active tab: text-accent + border-b-2 border-accent
- Inactive: text-muted, hover text-white

### StepCard
- bg-card, border border-subtle, rounded-lg, p-4
- Left: step number circle (bg-accent when active, bg-card when done)
- Content: title (text-white font-medium) + description (text-muted text-sm)
- Connector line between steps: border-l-2 border-subtle

### Chat Bubble
- User: bg-accent/10, border border-accent/20, text right
- AI: bg-card, border border-subtle, text left
- No avatars. Just alignment + color difference.

### Quiz Card
- Single MCQ visible at a time
- 4 options: bg-card border, hover border-accent
- Selected: border-accent bg-accent/10
- After grade: correct = border-green-500, wrong = border-red-500

## Spacing
- Page padding: px-6 py-8 max-w-3xl mx-auto
- Card gap: gap-4
- Section gap: gap-8

## Do NOT
- No gradients
- No box shadows
- No illustrations or icons packs (use unicode/emoji sparingly)
- No animations except subtle fade-in on page load
- No modals