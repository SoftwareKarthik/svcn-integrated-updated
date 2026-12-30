# SVCN College website

Public website. It has no login of its own: every login goes to the SVCN ERP at `/erp/`.

Start everything with `START_ALL.bat` in the folder above (FeeNest, ERP, website), then open http://127.0.0.1:5173 .

- Login menu links: `src/data/erp.js`
- Tests: `npm test`
- Live build (website + ERP in `dist/`): `npm run build:all` (install packages in `../svcn-erp/frontend` first)
- On the live server: send `/api` to the ERP backend, `/erp/...` to `dist/erp/index.html`, other paths to `dist/index.html`.

## Public content and artwork

SVCN's official website is the basis for the college profile, courses, placements, admissions contacts and dated notices.
The header banner, emblem, campus entrance photograph and department images are from the official [SVCN homepage](https://svcn.ac.in/).
The alumni photograph is from the official [SVCN gallery](https://svcn.ac.in/gallery/).
