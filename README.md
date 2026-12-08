# Pill Navigation UI Upgrade

A responsive recreation of the uploaded **PILL NAVIGATION UI UPGRADE** video, built with plain HTML, CSS and JavaScript.

## UI recreated

- Page title: PILL NAVIGATION UI UPGRADE.
- Basic Pill UI: three equal CALL / LIST / HELP segments; selected segment uses a teal fill and white text.
- Premium Pill UI: silver-grey neumorphic pill, inset highlights/shadows, rounded segments, teal selected text and icon.
- Both navigation examples work independently.
- Clicking an option moves the active state and updates the small selected label.
- Responsive layout and keyboard-accessible native buttons.

## Source fragments readable in the video

The video shows this HTML structure (icon spans are present; the original icon contents are not legible):

```html
<button class="pill-item active">
  <span class="pill-icon"></span>
  CALL
</button>
<button class="pill-item">
  <span class="pill-icon"></span>
  LIST
</button>
<button class="pill-item">
  <span class="pill-icon"></span>
  HELP
</button>
```

Visible CSS properties from the premium pill:

```css
.premium-pill {
  display: flex;
  border: 1px solid #b9bdc2;
  border-radius: 999px;
  background: linear-gradient(180deg, #e4e7ea 0%, #d8dbdf 50%, #e8eaed 100%);
  box-shadow:
    inset 0 3px 5px rgba(0, 0, 0, 0.12),
    inset 0 -2px 4px rgba(255, 255, 255, 0.85),
    0 2px 4px rgba(0, 0, 0, 0.10);
}

.premium-pill .pill-item.active {
  color: #1ca2a4;
  background: linear-gradient(180deg, #cbd1d8 0%, #e1e6ec 45%, #d2d7dd 100%);
}
```

The code window also shows JavaScript selecting `.pill-item` elements. The original full code is too small to read reliably in the recording. The snippets above preserve the readable structure and CSS values; the remaining source in this project is a working reconstruction, not a byte-for-byte extraction of the creator's complete code.

## Run

No package installation required. Extract the ZIP and open `index.html` in a browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

```text
pill-navigation-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
