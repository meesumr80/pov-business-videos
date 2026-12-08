# POV Business — video pipeline

- `Episodes/` — scripts, image prompts, backgrounds (`backgrounds/BGxx.jpg`), voiceover (`audio/voiceover.wav`) per episode.
- `studio/` — Remotion project that turns each episode into a video.

## Render a video on GitHub
1. Repo → **Actions** → **Render video** → **Run workflow**.
2. Composition: `EP01-Laundromat`. Frames: leave empty for the full video, or e.g. `0-899` for a 30-second test.
3. When the run finishes, download the MP4 from the run's **Artifacts** section.

Or from a terminal: `gh workflow run render.yml -f composition=EP01-Laundromat` then `gh run download`.

## Preview locally
```
cd studio
npm install
npm run dev
```
