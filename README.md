# PreviewPad

PreviewPad is a tiny web app for writing Markdown and instantly previewing the rendered HTML. It's great for quick notes, documentation snippets, and drafting content that you'll paste into blogs or wikis.

## Features

* Live Markdown ➜ HTML preview
* Shareable links for quick viewing on other devices
* Clean, distraction‑free interface
* Copy rendered HTML to your clipboard with one click
* Works locally, no accounts required

## Getting Started

### Requirements

* Node.js (v16 or newer recommended)
* npm

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Then open your browser to **[http://localhost:3000](http://localhost:3000)**.

## Usage

1. Type Markdown in the left editor pane.
2. The preview updates in real time on the right.
3. Click **Copy HTML** to copy the rendered output.
4. Click **Share** to generate a link you can open on another device or send to a friend. Anyone with the link can view the note at `/n/:id`.

## Configuration

* **Port**: Set `PORT` in your environment to change the port (defaults to `3000`).

## Project Structure

```
previewpad/
├─ package.json
├─ server.js
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ .gitignore
└─ README.md
```

## License

MIT © PreviewPad