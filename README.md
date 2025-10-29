VYANA — Full package for GitHub Pages (Light + Orange theme)

Contents:
- index.html (Home)
- vendor.html (Vendor dashboard)
- login, signup, account, orders, cart, blog, privacy, vendor-policy, about pages
- style.css, app.js, vendor-script.js, firebase.js (placeholder)
- assets/logo.png, assets/sample.png
- sample_data.json (demo products)

How to use:
1. Extract files to repo root (or create new repo and upload).
2. (Optional) Replace firebase.js with your Firebase project config to enable live DB features.
3. Enable GitHub Pages: Settings > Pages > Branch: main, Folder: / (root).
4. Quick vendor test: in browser console run:
   localStorage.setItem('vyana_uid','test-vendor-1')
   then open /vendor.html to add products (they will save when firebase is configured).
