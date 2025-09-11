(() => {
  const editor = document.getElementById('editor');
  const preview = document.getElementById('preview');
  const copyBtn = document.getElementById('copyBtn');
  const clearBtn = document.getElementById('clearBtn');
  const shareBtn = document.getElementById('shareBtn');

  let debounceTimer = null;

  async function renderMarkdown() {
    const content = editor.value;
    try {
      const res = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown: content })
      });

      if (!res.ok) {
        throw new Error('Failed to render');
      }

      const data = await res.json();
      preview.innerHTML = data.html || '';
    } catch (err) {
      preview.innerHTML = '<p style="color:#f87171">Something went wrong while rendering.</p>';
    }
  }

  function scheduleRender() {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(renderMarkdown, 250);
  }

  async function copyHtml() {
    const html = preview.innerHTML;
    try {
      await navigator.clipboard.writeText(html);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy HTML'), 1200);
    } catch {
      // Fallback
      const tmp = document.createElement('textarea');
      tmp.value = html;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy HTML'), 1200);
    }
  }

  function clearEditor() {
    editor.value = '';
    scheduleRender();
    editor.focus();
  }

  async function shareNote() {
    const content = editor.value;
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown: content })
      });
      if (!res.ok) throw new Error('Failed to create share link');
      const data = await res.json();
      const link = `${window.location.origin}/n/${data.id}`;

      // Try to copy link to clipboard
      try {
        await navigator.clipboard.writeText(link);
        shareBtn.textContent = 'Link Copied';
      } catch {
        // Fallback: reveal the link in a prompt
        window.prompt('Shareable link:', link);
        shareBtn.textContent = 'Share';
      }
      setTimeout(() => (shareBtn.textContent = 'Share'), 1500);
    } catch (e) {
      shareBtn.textContent = 'Try Again';
      setTimeout(() => (shareBtn.textContent = 'Share'), 1500);
    }
  }

  // Events
  editor.addEventListener('input', scheduleRender);
  copyBtn.addEventListener('click', copyHtml);
  clearBtn.addEventListener('click', clearEditor);
  if (shareBtn) shareBtn.addEventListener('click', shareNote);

  // Initial render on load
  window.addEventListener('DOMContentLoaded', renderMarkdown);
})();