/**
 * Google Drive "Watch Video" Button Handler
 *
 * HOW TO USE:
 * 1. Upload your video to Google Drive
 * 2. Right-click → Share → set to "Anyone with the link"
 * 3. Open the video — your URL looks like:
 *    https://drive.google.com/file/d/FILE_ID_HERE/view
 * 4. Copy just the FILE_ID_HERE part
 * 5. In index.html, find the Watch Video button for that card and set:
 *    data-gdrive="FILE_ID_HERE"
 *
 * If no video exists for a card, remove the data-gdrive attribute
 * or delete the Watch Video button entirely.
 */

document.addEventListener('DOMContentLoaded', () => {
  const videoButtons = document.querySelectorAll('.watch-video-btn[data-gdrive]');

  videoButtons.forEach(btn => {
    const fileId = btn.getAttribute('data-gdrive');

    if (!fileId || fileId === 'YOUR_GOOGLE_DRIVE_FILE_ID_HERE') {
      // No real ID yet — hide the button so it doesn't appear broken
      btn.style.display = 'none';
      return;
    }

    // Build the Google Drive view URL and set it on the link
    btn.href = `https://drive.google.com/file/d/${fileId}/view`;
  });
});

/**
 * Smooth nav active state highlight
 */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => observer.observe(s));
