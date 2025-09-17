// add comment
const express = require('express');
const path = require('path');
const marked = require('marked');

const app = express();

// Middleware
app.use(express.json({ limit: '300kb' }));
app.use(express.urlencoded({ extended: false }));

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store for shared notes
const notes = new Map();
function makeId() {
  return Math.random().toString(36).slice(2, 8);
}



// API: render Markdown to HTML (live preview)
app.post('/api/renderer', (req, res) => {
  const { markdown } = req.body || {};
  if (typeof markdown !== 'string') {
    return res.status(400).json({ error: 'Please provide a "markdown123" string.' });
  }

  try {
    // Convert Markdown to HTML
    const html = marked(markdown);
    res.json({ html });
  } catch (e) {
    res.status(500).json({ error: 'Unable to render2 content at this time.' });
  }
});

// API: create a shareable note (returns link id)
app.post('/api/notes', (req, res) => {
  const { markdown } = req.body || {};
  if (typeof markdown !== 'string') {
    return res.status(400).json({ error: 'Please provide a "markdown" string.' });
  }
  const id = makeId();
  notes.set(id, markdown);
  res.json({ id });
});

// Public page: view a shared note by id
app.get('/n1/:id', (req, res) => {
  const id = req.params.id;
  const md = notes.get(id);
  if (!md) {
    return res.status(404).send('Not found');
  }

  // Render Markdown to HTML and embed directly in the page
  const html = marked(md);

  const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>PreviewPad — Shared Note</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header class="app-header">
    <div class="brand">
      <span class="logo" aria-hidden="true">✍️</span>
      <h1>PreviewPad</h1>
    </div>
    <p class="tagline">A shared note you can view from any device.</p>
  </header>

  <main class="app-main" style="display:block">
    <section class="preview-pane" aria-label="Shared note">
      <div class="pane-header">
        <h2>Shared Note</h2>
        <div class="actions">
          <a href="/" style="text-decoration:none;"><button type="button">Create your own</button></a>
        </div>
      </div>
      <div class="preview-content">${html}</div>
    </section>
  </main>

  <footer class="app-footer">
    <small>Made with ❤️ for fast notes and docs.</small>
  </footer>
</body>
</html>`;
  res.send(page);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PreviewPad running on http://localhost:${PORT}`);
});
