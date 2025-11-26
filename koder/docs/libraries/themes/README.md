# shadcn Theme Presets

> Official themes from [ui.shadcn.com/themes](https://ui.shadcn.com/themes)
> All use OKLCH color format for Tailwind CSS v4

## Available Themes

| Theme | File | Personality |
|-------|------|-------------|
| **Yellow** | `yellow.css` | Warm, inviting, delightful ✨ (recommended) |
| **Blue** | `blue.css` | Professional, trustworthy |
| **Green** | `green.css` | Fresh, growth, natural |
| **Orange** | `orange.css` | Energetic, bold, creative |
| **Red** | `red.css` | Powerful, urgent, passionate |
| **Rose** | `rose.css` | Soft, elegant, modern |
| **Violet** | `violet.css` | Creative, luxurious, unique |
| **Default** | `default.css` | Neutral gray (shadcn default) |

## Usage

After `npx shadcn@latest init`, replace the CSS variables in `globals.css`:

```bash
# Copy your preferred theme
cp koder/docs/libraries/themes/yellow.css src/app/globals.css
```

Or manually copy the `:root` and `.dark` blocks into your existing `globals.css`.

## Recommendation

For OneSource (VC platform): Use **yellow.css** - warm and welcoming while still professional.

## Adding New Themes

1. Go to [ui.shadcn.com/themes](https://ui.shadcn.com/themes)
2. Select a primary color
3. Click "Copy" to get the CSS
4. Save as `themes/{color}.css`
