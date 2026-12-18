# CallForge AI — iPhone-first starter

## Included
- Mobile-first responsive interface for iPhone Safari
- PWA metadata and basic service worker
- Six starter character profiles
- Local photo selection for two participants
- Dialogue, style and voice-style controls
- Vertical video-call scene mockup
- Preview and session history

## Important: rendering is not yet connected
This is a working front-end starter, not a complete AI video rendering service. Real AI-generated portraits, text-to-speech, talking-face animation, MP4 rendering, accounts and cloud storage require external services and credentials. The Render MP4 control deliberately reports this limitation instead of pretending to render.

## Run
Requires Node.js 18+:
```bash
npm install
npm run dev
```

## Deploy for iPhone
Deploy the project to a static-compatible host such as Vercel or Netlify, then open its HTTPS URL in Safari and choose Share → Add to Home Screen. A public deployment and domain are not included in this source bundle.

## Production integrations still needed
- Image generation provider for original character portraits
- TTS provider with voice-rights checks
- Talking-head/video rendering provider or self-hosted GPU worker
- Supabase or equivalent for secure storage and user accounts
- Server-side API routes to protect provider credentials

Use only photos and voices you have permission to use. Clearly label generated scenes as AI-created and avoid presenting fictional calls as real evidence.
