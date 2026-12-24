# Rei no Hoshi (Zero Star)

A static vertical-scroll manga reader. No build step and no dependencies.

- `index.html`, `style.css`, `reader.js`: the reader
- `chapters.js`: the chapter list the reader loads (a script, so the reader also works when opened from a folder)
- `chapters.json`: the same list as plain data, for other tools
- `chapters/<id>/color/NN.jpg` and `chapters/<id>/bw/NN.jpg`: each chapter cut into slices, in colour and in black and white

Readers scroll down. Inside a panel, speech bubbles read from right to left. The Version dropdown (or the `B` key) switches between colour and black and white without losing the reading position.

## Read it on your own computer

Either double-click `index.html`, or double-click `Start reader.bat` (Windows), which serves the folder on `http://localhost:8080` and opens it. The second way needs Python; the file looks for it, including the one that ships with ComfyUI.

## Put it on GitHub

```
git init
git add .
git commit -m "Rei no Hoshi reader, chapter 1"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## Put it on Vercel

1. On vercel.com choose Add New, then Project, and import the GitHub repo.
2. Framework preset: Other. Leave the build command and output directory empty.
3. Deploy. Every later push to `main` redeploys the site.

## Add a chapter

Put the slices in `chapters/<id>/color` and `chapters/<id>/bw` with two-digit names, then add the same entry to both `chapters.js` and `chapters.json`, listing each slice's width and height in order:

```
{ "id": "02", "number": 2, "title": "Best Seat", "slices": [[1000, 1780], [1000, 1432]] }
```
