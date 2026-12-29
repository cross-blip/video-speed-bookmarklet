(() => {
  const videos = [];
  let blockedFrames = 0;
  function scan(root) {
    for (const element of root.querySelectorAll('*')) {
      if (element.localName === 'video') videos.push(element);
      if (element.shadowRoot) scan(element.shadowRoot);
      if (element.localName === 'iframe' || element.localName === 'frame') {
        try {
          const doc = element.contentDocument;
          if (doc) scan(doc); else blockedFrames++;
        } catch (_) { blockedFrames++; }
      }
    }
  }
  scan(document);
  if (!videos.length) {
    alert('No accessible video found on this page.' + (blockedFrames ? ' Some frames are inaccessible to bookmarklets.' : ''));
    return;
  }
  let video = videos[0];
  if (videos.length > 1) {
    const labels = videos.map((v, i) => {
      const rect = v.getBoundingClientRect();
      const state = v.ended ? 'ended' : v.paused ? 'paused' : 'playing';
      const title = v.getAttribute('aria-label') || v.getAttribute('title') || '';
      return (i + 1) + '. ' + state + ', ' + Math.round(rect.width) + '×' + Math.round(rect.height) + (title ? ', ' + title.slice(0, 80) : '');
    });
    const choice = prompt('Choose a video by number:\n' + labels.join('\n') + (blockedFrames ? '\nSome frames are inaccessible.' : ''), '1');
    if (choice === null) return;
    const index = Number(choice.trim());
    if (!choice.trim() || !Number.isInteger(index) || index < 1 || index > videos.length) {
      alert('Invalid video number.'); return;
    }
    video = videos[index - 1];
  }
  const value = prompt('Playback speed (1 = normal):', String(video.playbackRate));
  if (value === null) return;
  const rate = Number(value.trim().replace(',', '.'));
  if (!value.trim() || !Number.isFinite(rate) || rate <= 0) {
    alert('Enter a number greater than zero.'); return;
  }
  try { video.playbackRate = rate; }
  catch (_) { alert('This speed is not supported by your browser.'); }
})();
