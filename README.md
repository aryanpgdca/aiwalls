# AI Wallpapers Hub — 3D Wallpaper Gallery (GitHub Pages)

Ek luxury 3D dark-mode wallpaper website jo seedha aapke **Google Drive folder** se photos & wallpapers live display karti hai.

## ZIP ke andar kya files hain?
- `index.html` — Poori 3D website (Three.js 3D space, 3D tilt cards, Phone Lockscreen preview, HD Download)
- `config.js` — Yahan apna Google Drive / Apps Script link paste karna hai
- `Code.gs` — Error-free Google Apps Script code (`script.google.com` ke liye)
- `.nojekyll` — GitHub Pages fast deployment ke liye
- `README.md` — Setup guide

---

## Step 1: Google Drive Folder Public Karein
1. Google Drive mein apna wallpapers folder open karein.
2. **Share** par click karein -> **General access** ko **"Anyone with the link"** aur role **"Viewer"** set karein.
3. Folder ka link copy karein (link mein `/folders/` ke baad jo code hota hai wahi aapka **Folder ID** hai).

## Step 2: Google Apps Script Deploy Karein (Free, No API Key)
1. [https://script.google.com](https://script.google.com) open karein aur **New Project** banayein.
2. Editor ke andar jo bhi default code ho use **poora delete** kar dein.
3. Is ZIP mein maujood `Code.gs` file ka poora code copy-paste karein.
4. `YAHAN_APNA_FOLDER_ID_DAALEIN` ki jagah apna **Folder ID** paste karein aur **Save** karein.
5. **Deploy -> New deployment -> Select type: Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. **Deploy** par click karein (agar permission maange to *Advanced -> Go to project -> Allow* kar dein).
7. Jo **Web app URL** (`/exec` par khatam hone wala) mile, use copy kar lein.

## Step 3: `config.js` Update Karein
1. `config.js` file open karein.
2. `appsScriptUrl: ""` ke andar apna copied Web App URL paste karein:
   ```js
   appsScriptUrl: "https://script.google.com/macros/s/YOUR_URL_HERE/exec",
   folderId: "YOUR_FOLDER_ID_HERE",
   ```
3. File save kar dein.

## Step 4: GitHub Par Upload & Live Karein
1. GitHub par ek naya **Public** repository banayein (jaise `ai-wallpapers-hub`).
2. ZIP ko extract karein aur saari files (`index.html`, `config.js`, `Code.gs`, `.nojekyll`, `README.md`) ko repository mein **Add file -> Upload files** karke **Commit changes** kar dein.
3. Repository ke **Settings -> Pages** mein jayein:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` -> `/ (root)` -> **Save**
4. 1–2 minute baad aapki website `https://<your-username>.github.io/<repo-name>/` par live ho jayegi!
