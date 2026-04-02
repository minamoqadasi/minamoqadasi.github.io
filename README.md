# Portfolio Website

This is a simple static portfolio site made with HTML, CSS, and JavaScript.

## Files

- `index.html` contains the page structure and text sections.
- `style.css` controls the visual design and responsive layout.
- `script.js` contains the project list and renders the project cards.

## How To Add Your Projects

Open `script.js` and update the `projects` array.

Each project uses this shape:

```js
{
  title: "Project Name",
  description: "Short summary of what the project does.",
  tags: ["HTML", "CSS", "JavaScript"],
  liveUrl: "https://your-live-site.com",
  codeUrl: "https://github.com/your-name/your-repo",
}
```

## Personal Info To Replace

- The site already uses Mina Moqadasi and mentions CSUN in `index.html`
- Replace the contact links in `index.html`
- Update the sample project entries in `script.js`

## Preview Locally

You can open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 8000
```
