# Basic 4 French — Week 4 Audio Clips

A small, dependency-free web audio player containing the 52 individual French recordings, numbered to follow the Week 4 quiz sequence.

## Contents

- `audio/` — 52 individually trimmed MP3 files.
- `data/clips.json` — data used by the web player.
- `data/week4-index.csv` — clip number, French expression, source start/end timestamps, and MP3 filename.
- `index.html`, `styles.css`, `app.js` — responsive browser-based listening interface.
- `source/week4-original-recording.wav` — original recording used to create the clips.
- `scripts/cut_audio.py` — script to regenerate the MP3 clips from the original WAV and CSV timestamps.

## Run locally

Because the page loads `data/clips.json` with `fetch`, serve the folder using a local web server. For example:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Re-create the MP3 files

Install FFmpeg and make sure `ffmpeg` is available on your PATH. From the repository root run:

```bash
python scripts/cut_audio.py
```

The script reads the start/end timestamps in `data/week4-index.csv` and writes the corresponding MP3 files into `audio/`.

## Notes

- Clip numbering follows the supplied 1–52 French expression order.
- The source recording and timestamp CSV are included so the cuts can be reproduced.
- No build step, npm packages, or external JavaScript libraries are required.
