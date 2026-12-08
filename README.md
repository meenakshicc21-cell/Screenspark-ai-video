# SceneSpark Version 2.0 — live image-to-video starter

This version adds a real video-generation API route. It animates an uploaded still image using Kling v2.6 through Vercel AI Gateway.

## Important before use
- This is a deployable starter project, not a hosted app.
- Video generation is **not free or unlimited**. Vercel AI Gateway's model page currently lists $5 in recurring monthly credits for free users and Kling v2.6 image-to-video at $0.04/second at its lowest configuration. Prices and eligibility can change. Check the live model page before generating: https://vercel.com/ai-gateway/models/klingai/kling-v2.6-i2v
- The first live version animates an uploaded image. Text-to-image scene creation is the next integration step.
- Never put your API key in browser code or share it with anyone.

## Deploy (requires a Vercel account and an AI Gateway key)
1. Create a GitHub account if you do not already have one.
2. Create a new GitHub repository and upload the files from this folder.
3. Sign in to Vercel and import that GitHub repository.
4. In Vercel project Settings → Environment Variables, add:
   - Name: `AI_GATEWAY_API_KEY`
   - Value: your private AI Gateway API key from https://vercel.com/dashboard/ai
5. Deploy the project.
6. Open the deployed website, upload a JPG/PNG scene image under 10 MB, write a motion prompt, and generate one 5-second test clip.

## Run locally (developer computer)
- Install Node.js 20 or later.
- Run `npm install`
- Copy `.env.example` to `.env.local` and add your key.
- Run `npm run dev` and open http://localhost:3000

## What this version supports
- PNG/JPG upload up to 10 MB
- 5- or 10-second image-to-video clips
- 16:9, 9:16, and 1:1 aspect ratios
- Optional generated audio
- MP4 download
- Server-side API key handling

## Next milestone
Connect a text-to-image model so the app can turn each storyboard scene prompt into an image automatically, then animate each image and assemble the clips into a longer MP4.
SceneSpark AI Video Studio
Trigger SceneSpark deployment
