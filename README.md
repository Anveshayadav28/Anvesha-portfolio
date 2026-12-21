# Anvesha Yadav, portfolio

One 3D desk at night. Scrolling pours the chai, then moves a torch from object to object. Each object is a project.
React, Vite and three.js. Every object is modelled in code, so there are no 3D files to load.

```bash
npm install
npm run dev      # local preview
npm run build    # production files in dist/
```

## Changing things

- **Words, projects, skills, links:** `src/content.js`
- **Photo in the frame:** `src/portrait.webp` (4:5)
- **Screenshot on the TV:** `src/promoai.webp`
- **Objects:** `src/scene/objects.js`
- **Where objects stand and how the camera sees them:** `SPOTS` and `VIEWS` at the top of `src/scene/scene.js`
- **Colours and type:** the top of `src/styles.css`

To add a project, add it to `projects` in `src/content.js`, make an object for it in `src/scene/objects.js`, then give the same `id` a line in `things`, `SPOTS` and `VIEWS`.

Visitors who ask for less motion get still objects. Without WebGL the page still reads as text.
