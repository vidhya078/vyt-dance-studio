# VYT Dance Studio — Asset & Verification Guide

Place your original studio assets at these paths:

1. **Original Logo** (proportions preserved automatically):
   - `public/assets/logo/vyt-logo.png`

2. **Founder & Director Photographs** (original photos only):
   - Founder – Kishoni: `public/assets/team/founder-kishoni.jpg`
   - Director – Vicky Master: `public/assets/team/director-vicky-master.jpg`

3. **Official Instagram URL**:
   Edit `STUDIO_INFO.social` in `src/config/studioConfig.js`:
   ```js
   social: {
     instagramUrl: 'https://www.instagram.com/YOUR_VERIFIED_HANDLE/',
     instagramHandle: '@YOUR_VERIFIED_HANDLE',
   }
   ```
