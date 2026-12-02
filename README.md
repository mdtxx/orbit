# Orbit — a calm task manager

A small, keyboard-friendly task manager that keeps your day quiet.
No account, no backend — tasks and theme live in `localStorage`.

## Features

- Add, complete and delete tasks
- Filters: all, today, completed
- Progress ring and live counts
- Light / dark theme toggle (remembered)
- Delete-completed and empty states
- Responsive layout with a mobile-friendly sidebar

## Run locally

```bash
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.

## Structure

```
index.html   app shell and markup
style.css    warm paper-inspired design system
script.js    state, rendering and localStorage persistence
```

Designed & built by [Tamim Iqbal](https://github.com/mdtxx).
