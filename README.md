# PremiumPortfolio

The single-page React and Vite portfolio for Vinayagamoorthy Paviththira. The site is frontend-only.

## Run locally

Use Node.js 22 (the version used by the deployment workflow).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, including the `/portfolio_paviththira/` path. Use `npm run lint` and `npm run build` to verify a change. `npm run preview` serves the production build locally.

## Update the content

- **Projects.** Add an entry to `src/data/projects.js` with a unique ID, title, category, short and detailed descriptions, technologies, an imported screenshot and its alt text. Set `featured` to place a project first. Add `context`, `demoUrl`, and `repositoryUrl` when verified. Omitted links stay hidden. To add a real demo recording, put a WebM or MP4 file in `public/project-previews` and set the project’s base-aware `videoUrl`. Set `videoType: 'video/mp4'` for MP4. Visitors can switch between the video and the screenshot. Category filtering appears when the list reaches `projectFilterThreshold` and has more than one category.
- **Certificates.** Add an entry to `src/data/certificates.js` with a unique ID, `title`, and `issuer`. Optionally add `issueDate`, `image`, and `credentialUrl`. Import a certificate image from `src/assets` or use a base-aware public asset URL. An image enables the keyboard-accessible preview.
- **Resume.** Place the PDF at `public/Paviththira_Resume.pdf` and reload. The hero enables the download when the base-path-aware URL responds with the PDF content type. Otherwise it links to Contact.
- **Profile image.** Save the new portrait in `public` and update `photo` in `src/data/profile.js` using `import.meta.env.BASE_URL`. The current display file is `public/profile.webp`, and `public/profile.png` is the original.
- **Skills and journey.** Update `src/data/skills.js` and `src/data/journey.js`. For an activity photo, add `photo` and `photoAlt` to its entry.

## 3D workspace

The laptop and desk are procedural Three.js scenes rendered with React Three Fiber. The scene module loads when a workspace approaches the viewport. Browsers without WebGL receive a lightweight CSS fallback, and the About controls work in either mode.

## GitHub Pages

The deployment workflow builds `dist` using Node.js 22 and runs on pushes to `main` or manual dispatch. Keep the Vite base path at `/portfolio_paviththira/` for this project site.
