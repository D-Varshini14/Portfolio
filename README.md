# Varshini D — Software Developer Portfolio

Editorial developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting Started Locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Create a production build**
   ```bash
   npm run build
   npm run preview
   ```

## Updating Resume, Links & Project Data

All portfolio content lives in a single structured file: `src/data/resume.js`.

- **LinkedIn & GitHub URLs**: Update `profile.linkedinUrl` and `profile.githubUrl`.
- **Resume PDF Download**: Place your PDF at `public/Varshini_D_Resume.pdf` and set `profile.pdfPath` to `'/Varshini_D_Resume.pdf'`. (Even without a static file, the Resume modal supports printing or saving directly as PDF.)
- **Project Links**: Add `repoUrl` and `liveUrl` inside `projects` entries when ready to display GitHub and Live Demo buttons.
- **Certification Links**: Add `credentialUrl` inside `certifications` entries to show external verification links.
- **Contact Form API (Optional)**: Add a Formspree endpoint to `profile.formEndpoint` for direct API submissions; otherwise, the form validates input and opens a structured `mailto:` draft.

## Publishing to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
2. Import your GitHub repository.
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
