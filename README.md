# 🎨 Artwork Explorer – React + TypeScript

A production-focused React application that displays artwork data from the Art Institute of Chicago API using a PrimeReact DataTable with **server-side pagination** and **persistent row selection**.

This project was built as part of a frontend internship assignment with strict performance and architecture constraints.

---

## 🚀 Tech Stack

* React (Vite)
* TypeScript
* PrimeReact DataTable
* Fetch API
* CSS / PrimeFlex

---

## 📡 API Used

Art Institute of Chicago API
https://api.artic.edu/api/v1/artworks

---

## ✨ Features

* Server-side pagination (data fetched per page only)
* Artwork table with required fields:

  * Title
  * Place of Origin
  * Artist
  * Inscriptions
  * Date Start
  * Date End
* Checkbox row selection
* Select/Deselect all rows on current page
* Persistent selection across pages
* Custom selection overlay to select first **N** rows globally
* Clean and minimal TypeScript architecture

---

## 🧠 Selection Strategy

To meet performance constraints and avoid unnecessary data usage:

* Only current page data is stored in memory
* Selected rows are tracked using a Set of IDs
* Custom “Select N rows” feature uses index-based logic
* No prefetching of other pages
* No cross-page data storage

This ensures the application remains scalable and memory-efficient.

---

## 📂 Project Structure

```
src/
 ├── components/
 ├── hooks/
 ├── services/
 ├── types/
 ├── App.tsx
```

---

## ⚙️ Local Setup

```bash
npm install
npm run dev
```

---

## 🌐 Deployment

The project can be deployed on any static hosting platform such as:

* Netlify
* Cloudflare Pages
* GitHub Pages

Build command:

```bash
npm run build
```

Publish directory:

```
dist
```

---

## 📌 Notes

This project focuses on:

* performance-safe pagination
* predictable state management
* scalable selection logic
* clean and maintainable architecture

---

## 👨‍💻 Author

**Aayush Roy**
Full Stack Developer | MERN | React | TypeScript
GitHub: https://github.com/Aayush-Roy
