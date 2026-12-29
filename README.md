# Video Speed Bookmarklet

Set HTML video playback speed with a bookmark and your browser's built-in prompt. No extension or account is required.

## Install and use

1. Open [bookmarklet.txt](bookmarklet.txt) and copy the entire single line, including `javascript:`. On GitHub, use the **Raw** view to copy it.
2. Create a bookmark in Firefox or a Chromium-based browser such as Chrome, Edge, or Brave.
3. Name it **Video Speed**, paste the copied line into its URL or location field, and save it. Enable the bookmarks toolbar if needed.
4. Open a page with a video, start playback, and click the bookmark. Enter a speed such as `1`, `1.5`, or `2` and confirm. Cancel leaves the speed unchanged.

If multiple accessible videos are found, choose one by number. The list shows whether each video is playing, paused, or ended, its displayed dimensions, and its accessible label or title when available. Speed applies to the selected video until the page or player resets it.

## Limitations

- Browsers may mute audio at extreme playback rates. This bookmarklet cannot override the browser's audio limits; the threshold depends on the browser and its settings.
- The bookmarklet searches the page, accessible frames, and open shadow roots. Browser security prevents access to cross-origin frames and closed shadow roots, and non-HTML players cannot be controlled. Some sites block bookmarklets or reset playback speed. Where possible, open the video frame directly in its own tab and try the bookmarklet there.
- Browser support and available speed ranges vary. The project is intended for current Firefox and Chromium-based desktop browsers; please report compatibility issues.

## Development

Edit `speed.js` and run `python3 build.py` to regenerate `bookmarklet.txt`. The generated bookmarklet contains all its code and makes no network requests.
