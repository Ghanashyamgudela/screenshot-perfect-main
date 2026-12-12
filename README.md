# Screenshot Perfect

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/901f6645-9b7e-4664-8fce-b15250eaf4f6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Grandma's Telugu quiz voice

The quiz uses Sarvam AI's `bulbul:v4-flash` model with the catalogued Telugu
conversation speaker `kavitha_te_conversation`. Speech requests go through the
server-only `POST /api/speech/synthesize` endpoint; the browser never receives the
Sarvam API key.

### Local setup

1. Create a Sarvam account and copy its API key.
2. Copy `.env.example` to `.env`, then replace the placeholder with your key:

   ```powershell
   Copy-Item .env.example .env
   # Edit .env and set SARVAM_API_KEY to your server-side key.
   ```

3. Install dependencies and start the app:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

The Vite development configuration reads only `SARVAM_API_KEY` from `.env` into
the server process. Do not rename it to a `VITE_` variable. `.env` is ignored by
Git; `.env.example` contains only a placeholder.

For deployment, configure `SARVAM_API_KEY` as a server-side secret in the hosting
platform (for Cloudflare, use a Worker secret). Never place it in browser code or
public build variables.

### Voice, playback, and credit-conscious caching

- The selected Telugu speaker ID and voice settings are in
  `src/lib/grandma-voice-config.ts`. Sarvam's official [text-to-speech API
  documentation](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api)
  documents MP3 output and pace, pitch, and expressiveness controls. The current
  [voice catalogue](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/voices)
  lists `kavitha_te_conversation` for `te-IN`.
- Audio is cached in this browser's IndexedDB by exact Telugu text and voice
  settings, with a bounded 64-clip cache. Replaying a cached clip does not call
  Sarvam again. Browser storage can be cleared by the user or browser.
- The **క్యాష్** button can pre-generate the quiz greeting, questions, and both
  answer explanations. This is optional; each uncached clip makes a Sarvam
  request and may use account credits. Free credits and limits depend on Sarvam's
  current account terms and are not unlimited.
- Grandma's supplied `public/images/grandmother.png` is unchanged. The existing
  speaking animation moves the image while audio plays; it is not lip-sync.

The Sarvam key is required for voice playback. If it is missing or credits are
exhausted, the quiz displays the server error and continues to allow gameplay.
