# How to edit this portfolio

Everything on the site is controlled by one file: **`projects.js`**.
Open `style.css` only to change the look, and `main.js` only to change how the site behaves.


## The top of the home page (`SITE`)
`name`, `tagline`, `email`, `links` (GitHub, LinkedIn). Optional: `intro` (2 to 3 sentences under the tagline) and `listLimit`.
- `listLimit: 6` is the default: "All projects" shows 6 rows, then a button shows the rest. `listLimit: 0` shows everything.
- Everything in this repo is public, including your email.

## Add a project
Copy a whole project block, paste it after another block, and fill it in. Keep `draft: true` until it is ready.

| Field | What it does |
|---|---|
| `slug` | Unique id used in the page link. Lowercase, hyphens, no spaces. Never change it later. |
| `title`, `summary`, `date` | Shown on the card and the project page. |
| `draft` | `true` hides the project everywhere. `false` publishes it. |
| `featured` | `true` shows it under "Selected work" (3 to 4 works best). |
| `category` | Leave `""` until you decide your categories. Once you fill it in, "All projects" groups itself. Use the exact same spelling on every project in a category. |
| `tools` | Short list: `["Fusion", "Python"]`. Shown on the project page and in the "All projects" list. |
| `links` | Buttons, like `{ label: "Code on GitHub", url: "https://github.com/..." }`. Use `[]` for none. |
| `images` | Photos and videos. The first one is the cover. |
| `notes` | The write-up. See below. |

Order on the site = order in the file. Move blocks up or down to reorder.


## Notes: text, bullets and tables
Each note is `["Heading", piece, piece, ...]`. A piece is a sentence, a bullet list, or a table, in any order.
Suggested headings: Objective, Approach, Results. Add or drop headings as each project needs.

```js
notes: [
  ["Objective", "A sentence or paragraph."],
  ["Approach", ["Step one ...", "Step two ...", "Step three ..."]],
  ["Results", "A sentence, then a table:", { table: [
    ["Damper", "Damping ratio", "Settling time"],
    ["Low", "0.1", "2.1 s"],
    ["High", "0.7", "0.6 s"]
  ] }]
]
```

## Photos
1. Format: JPG, PNG or WebP. **Not HEIC** (the iPhone default). Export or convert to JPG.
2. Size: about 1600 px wide and under 500 KB. squoosh.app shrinks photos free in the browser.
3. File name: lowercase, no spaces, like `suspension-cover.jpg`.
4. Upload: GitHub, open the `images` folder, **Add file**, **Upload files**, drag the photo in, **Commit changes**.
5. Point to it in `projects.js`. The path must match exactly, including the folder and extension. The site is case sensitive: `Cover.JPG` is not `cover.jpg`.
6. The first image is the cover. It is cropped to 4:3 on the home page, so keep the subject centered.

The caption is optional. You can write just the path, or add a caption:

```js
images: [
  "images/suspension-cover.jpg",
  { src: "images/suspension-plot.png", caption: "Bump response, three dampers." }
],
```

## Videos
1. Upload the video to YouTube and set it to **Unlisted** (free). Private videos will not play on the site.
2. Add it to the `images` list, with or without a caption:

```js
"https://youtu.be/XXXXXXXXXXX",
{ video: "https://youtu.be/XXXXXXXXXXX", caption: "Prototype test run." },
```

Normal YouTube, youtu.be and Shorts links all work. It plays on the project page, and can be the cover. Never upload video files to GitHub.

## Tailoring for an application
This site is your master portfolio. For a specific job or program, send direct links to the 3 or 4 most relevant project pages in your email or cover letter. Open a project and copy its address from the browser.

## Good to know
- Never put passwords or API keys in this repo. Old versions stay visible in the history.
- Project code lives in separate public repos, linked with `links`. Give each a README and a screenshot.
- To add a feature later, paste `projects.js`, `main.js` and `style.css` into a new chat and describe the change.
