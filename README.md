# How to edit this portfolio

Everything on the site is controlled by one file: **`projects.js`**.
Open `style.css` only to change the look, and `main.js` only to change how the site behaves.
Never edit `index.html` or `project.html`.

## Edit text
GitHub, open `projects.js`, click the pencil icon, change the words, click **Commit changes**.
The site updates in 1 to 2 minutes (refresh with Ctrl+F5).

Rules that keep it from breaking:
- Text stays inside double quotes: `"like this"`. To put a double quote inside text, write `\"`.
- Every line in a block ends with a comma, and every project block `{ ... }` is followed by a comma, except the last one.
- Don't delete brackets `[ ]`, braces `{ }` or commas you don't understand.

## Add a project
Copy one whole project block (from `{` to `},`) in `projects.js`, paste it right after another block, and change the fields.

| Field | What it does |
|---|---|
| `slug` | Unique id used in the page link. Lowercase, hyphens, no spaces. |
| `title`, `summary`, `date`, `role` | Shown on the card and the project page. |
| `featured` | `true` shows it under "Selected work" (3 to 5 works best). All projects also appear in "All projects". |
| `draft` | `true` hides the project everywhere until you set it back to `false`. |
| `category` | Leave `""` for now. Fill it in later and "All projects" groups itself. |
| `tools`, `tags` | Lists of short words: `["CAD", "Python"]`. |
| `links` | Buttons, like `{ label: "Code on GitHub", url: "https://github.com/..." }`. Use `[]` for none. |
| `images` | Photos and videos. The first one is the cover. |
| `notes` | `["Heading", "Text"]` pairs. Add, remove or rename them freely. |

Order on the site = order in the file. Move blocks up or down to reorder.

## Photos
1. Format: JPG, PNG or WebP. **Not HEIC** (the iPhone default). Export or convert to JPG.
2. Size: about 1600 px wide and under 500 KB. squoosh.app shrinks photos free in the browser. (GitHub's upload limit is 25 MB per file.)
3. File name: lowercase, no spaces, like `suspension-cover.jpg`.
4. Upload: GitHub, open the `images` folder, **Add file**, **Upload files**, drag the photo in, **Commit changes**.
5. Point to it in `projects.js`. The path must match exactly, including the folder and the extension. The site is case sensitive: `Cover.JPG` is not `cover.jpg`.
6. The cover is cropped to 4:3 on the home page, so keep the subject centered. The project page shows the full image.
7. `type` is a short honest label: Photo, CAD, Simulated, Measured, Schematic, AI-generated.

```js
images: [
  { src: "images/suspension-cover.jpg", caption: "The finished setup.", type: "Photo" },
  { src: "images/suspension-plot.png", caption: "Bump response, three dampers.", type: "Simulated" }
],
```

## Videos
1. Upload the video to YouTube and set it to **Unlisted** (free). Private videos will not play on the site.
2. Copy the link and add a line to the `images` list:

```js
{ video: "https://youtu.be/XXXXXXXXXXX", caption: "Prototype test run.", type: "Video" },
```

Normal YouTube, youtu.be and Shorts links all work. The video plays on the project page and shows a thumbnail with a play mark. It can be the cover too. Never upload video files to GitHub.

## Links at the top of the home page
In `SITE` at the top of `projects.js`: name, tagline, email, and the `links` list (GitHub, LinkedIn). Delete a line to remove a link. Don't link a profile that is still empty.

## If something breaks
- **Site is blank or only partly shows:** a comma, quote or bracket is missing in `projects.js`. Check the last thing you edited.
- **Image is missing:** check the path and capitals, and confirm the file is really inside the `images` folder on GitHub.
- **Change doesn't show:** wait 2 minutes and press Ctrl+F5. The Actions tab on GitHub should show a green check.
- **Video doesn't play:** check it is Unlisted (not Private) and the link is complete.

## Good to know
- The repo is public. Never put passwords or API keys in it. The email in `projects.js` is public too.
- Project code lives in separate public repos, linked with `links`. Give each a README and a screenshot.
- To add a feature later, paste `projects.js`, `main.js` and `style.css` into a new chat and describe the change.
