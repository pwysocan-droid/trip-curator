# Trip Curator

Image-based Airbnb trip discovery platform. Upload a travel photo, and Claude analyzes the aesthetic to curate personalized stays, experiences, and services.

## Quick Start

### 1. Install Dependencies

```bash
cd trip-curator
npm install
```

### 2. Set Environment Variables

Copy `.env.example` to `.env.local` and add your Anthropic API key:

```bash
cp .env.example .env.local
# Edit .env.local and add NEXT_PUBLIC_CLAUDE_API_KEY=your_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Visit **http://localhost:3000**

## Project Structure

```
trip-curator/
├── public/
│   └── data/
│       └── airbnb-mock-data.json          # Mock dataset (6 stays, 6 experiences, 6 services)
├── src/
│   ├── pages/
│   │   ├── _app.tsx                        # Next.js app wrapper
│   │   ├── index.tsx                       # Upload page
│   │   └── results.tsx                     # Trip curator results
│   ├── components/
│   │   ├── TripCard.tsx                    # Main trip display
│   │   ├── ListingCard.tsx                 # Individual listing card
│   │   ├── DurationSlider.tsx              # Trip length selector
│   │   └── MapWidget.tsx                   # Leaflet map with markers
│   ├── lib/
│   │   ├── types.ts                        # TypeScript types
│   │   └── utils.ts                        # Utilities (distance, constraint solver)
│   └── styles/
│       ├── globals.css                     # ECAL design system
│       ├── Home.module.css
│       ├── Results.module.css
│       ├── TripCard.module.css
│       ├── ListingCard.module.css
│       ├── DurationSlider.module.css
│       └── MapWidget.module.css
├── CLAUDE.md                               # Full specification
├── tsconfig.json
├── next.config.js
├── package.json
└── .env.example
```

## Design System (ECAL)

- **Ground**: `#F4F2EC`
- **Ink**: `#0A0A08`
- **Accent**: `#E8280A` (only for CTAs and semantic meaning)
- **Typography**: IBM Plex Mono (body), Barlow Condensed (headings, 9px uppercase tracked)
- **Borders**: 2px outer frame, 1px section dividers (sharp corners, no radius)

## Features

### Current (MVP)
- Image upload interface
- Mock data for Provence region
- 3-trip curator showing stay + experience + service
- Duration slider (3–14 nights) with dynamic pricing
- Monochrome Leaflet map with 150km radius overlay
- ECAL design system throughout
- Fully responsive (mobile-first)

### Future Enhancements
- Claude Vision API integration for image analysis
- Multi-region support (Paris, Bali, Naples, Kyoto)
- Real Airbnb data integration (partner API or browser automation)
- User accounts + saved trips
- Booking integration
- Weather forecasts
- Transportation planning

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Maps**: Leaflet + OpenStreetMap (grayscale filter)
- **Styling**: CSS Modules with ECAL design tokens
- **API**: Anthropic Claude (for vision analysis)
- **Deployment**: Vercel

## API Integration

### Claude Vision Analysis (TODO)

Currently mocked to return Provence. To enable:

1. Get API key from [console.anthropic.com](https://console.anthropic.com)
2. Add to `.env.local`: `NEXT_PUBLIC_CLAUDE_API_KEY=sk-ant-...`
3. Implement vision analysis in `src/lib/utils.ts`:

```typescript
export async function analyzeImage(imageBase64: string): Promise<VisionAnalysis> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.NEXT_PUBLIC_CLAUDE_API_KEY,
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {type: 'base64', media_type: 'image/jpeg', data: imageBase64},
            },
            {
              type: 'text',
              text: 'Analyze this image for travel aesthetic. Extract: region, vibe, aesthetic tags.',
            },
          ],
        },
      ],
    }),
  })
  // Parse response and return VisionAnalysis
}
```

## Development

### Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Deployment

### Vercel (Recommended)

```bash
vercel
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_CLAUDE_API_KEY`

## License

MIT

## Contact

Built by Paul @ Airbnb  
Specification: `CLAUDE.md`  
Vision: Image-based, taste-driven travel curation
