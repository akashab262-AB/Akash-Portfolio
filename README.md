# Akash K — Portfolio Website

Personal portfolio built with **React + Vite** showcasing Akash K's academic background, **Data Analytics** focus, Power BI/SQL/Excel skills, projects, training, and certifications.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Real Personal Assets

All content is centralized in [`src/data/portfolioData.js`](src/data/portfolioData.js).

1. **Profile Photo**
   - Place your photo at `public/profile.jpg` (or `.png` / `.webp`)
   - Set `personalInfo.profilePhoto = '/profile.jpg'`

2. **Resume PDF**
   - Place your PDF at `public/Akash_K_Resume.pdf`
   - Set `personalInfo.resumeUrl = '/Akash_K_Resume.pdf'`
   - When `null`, clicking **Download Resume** opens a printable summary preview modal.

3. **Original Certificates (7 files)**
   - Place each original PDF or image file inside `public/certificates/` (see `public/certificates/README.md`)
   - Set `fileUrl` (e.g. `'/certificates/hello-python.pdf'`) and `fileType` (`'pdf'` or `'image'`) for each certificate entry.

4. **Project Links**
   - Set `githubUrl` and/or `demoUrl` on any project inside `projects` once live URLs are available. Links render only when populated.
