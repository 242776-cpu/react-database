# lab11-profiles

A beginner-friendly React project that displays developer profiles with cards, skills, availability status, and contact buttons.

## Setup and Run

1. Open this folder in VS Code.
2. Open the terminal in this folder.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

### Production Build

```bash
npm run build
npm run preview
```

## Component Tree

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── data/
│   └── profiles.js
├── components/
│   ├── AboutMe.jsx
│   ├── Header.jsx
│   ├── Header.module.css
│   ├── Footer.jsx
│   ├── Footer.module.css
│   ├── ProfileCard.jsx
│   ├── ProfileCard.module.css
│   ├── ProfileList.jsx
│   ├── ProfileList.module.css
│   ├── SkillBadge.jsx
│   └── SkillBadge.module.css
└── screenshots/
    └── README.md
```

## Reflection Questions

1. **What is JSX, and how is it different from HTML in the browser?**
   JSX is a syntax extension for JavaScript that lets you write HTML-like code inside React components. Unlike HTML, JSX is not understood by browsers directly—it gets compiled by tools like Vite/Babel into JavaScript `React.createElement()` calls. JSX also allows embedding JavaScript expressions inside `{}`.

2. **Why do React component names start with capital letters, and what is the root component?**
   Component names must start with a capital letter so React can distinguish them from regular HTML DOM tags (like `<div>` or `<span>`). Lowercase names are treated as built-in HTML elements. The root component is `App`, which is rendered into the DOM by `main.jsx` via `createRoot`.

3. **What are props, and how are they different from normal variables?**
   Props (short for "properties") are read-only inputs passed from a parent component to a child component. Unlike normal variables defined inside a component, props come from outside and allow components to be reusable with different data.

4. **Why are keys needed when rendering lists, and why should array indexes generally be avoided?**
   Keys help React identify which items have changed, been added, or been removed, making re-rendering efficient. Array indexes should be avoided as keys when the list can reorder or items can be deleted, because using indexes can cause bugs with component state and UI synchronization.

5. **What is the difference between CSS Modules and inline styles?**
   CSS Modules scope class names locally to a component, preventing global style conflicts and supporting pseudo-classes like `:hover`. Inline styles are written as JavaScript objects directly on elements via the `style` prop but do not support pseudo-classes or media queries.