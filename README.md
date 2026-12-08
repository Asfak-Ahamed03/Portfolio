# Asfak Ahamed - Portfolio

React + TypeScript + Vite + Tailwind CSS + Three.js (React Three Fiber).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

Needs Node.js 20.19 or newer.

## Edit your content

Everything (text, projects, skills, links) is in **`src/constants/index.ts`**.

| I want to...                     | Edit                                              |
| -------------------------------- | ------------------------------------------------- |
| Change my bio                    | `ABOUT_PARAGRAPHS`                                |
| Add a project                    | `PROJECTS` (+ add an image in `src/assets/projects`) |
| Set real GitHub repo links       | `source_code_link` in each project                |
| Add a live-site link             | `live_site_link` in each project                  |
| Change skills                    | `TECHNOLOGIES` (3D balls, max 14) and `SKILL_GROUPS` |
| Change hero text                 | `src/components/hero.tsx`                         |

## Contact form (optional)

1. Get a free key at https://web3forms.com (enter your email).
2. Copy `.env.example` to `.env` and paste the key into `VITE_WEB3FORMS_ACCESS_KEY`.

Without a key, the form opens the visitor's email app instead.

## Deploy

Push to GitHub, then import the repo in Netlify, Vercel or Cloudflare Pages:
build command `npm run build`, output directory `dist`.
If you use the Web3Forms key, add it as an environment variable on the host.

## Credits

3D models (CC BY 4.0, credited in the footer):
"Gaming Desktop PC" by Yolala1232 and "Stylized planet" by cmzw.
Template originally by Sanidhya Kumar Verma (MIT, see LICENSE.md).
# Portfolio
Personal portfolio website showcasing my projects, technical skills, experience, and achievements as a Software Engineering undergraduate.
