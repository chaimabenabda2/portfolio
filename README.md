# Chaima Ben Abdallah — engineering portfolio

Angular 22 standalone application with SCSS, signals and Angular Router. Run commands in the directory containing angular.json. On this Windows machine that is C:\Users\Dell\Desktop\portfolio\portfolio.

## Local development

Use Node 24.15 or later in the 24.x line and npm 11.

```sh
npm ci
npm start
```

Open http://localhost:4200/ and follow the navigation links. Run the tests and production build with

```sh
npm test -- --watch=false
npm run build -- --configuration production --base-href /portfolio/
```

The Angular application builder emits the static website in `dist/portfolio/browser`. For a domain root omit the base-href flag. Serve builds over HTTP.

## Content and architecture

- `src/app/app.routes.ts` loads feature pages on demand. The title strategy in app.config.ts sets route and project metadata. Social crawlers without JavaScript receive the default metadata in src/index.html.
- `src/app/layout` contains navigation and footer. Shared cards, gallery controls, diagrams and result views live in `src/app/shared`.
- Edit `src/app/data/profile.ts` for the summary, expertise, interests and optional githubUrl, linkedinUrl and cvUrl. Only add a reviewed public CV to public/ and use a relative path such as cv.pdf. Everything under public/ is distributed.
- Edit experience.ts, skills.ts, education.ts and publications.ts in the data directory. Supply only verified URLs and bare DOI values.
- To add a project, copy a record in data/projects.ts using the Project interface in core/models. Choose a unique lower-case hyphenated id, a valid type and categories. Add an optimized public thumbnail with descriptive alt text. List architecture steps in processing order. The gallery and /#/projects/:id route update automatically. Put additional university and personal entries in the additional array. Edit the featured IDs in features/home/home.ts to change homepage selections.
- Empty images, metrics, results and lessonsLearned fields are editable placeholders hidden from visitors. Use only approved material and verified findings. Keep private details out of source files as well as the UI. The SVGs are synthetic illustrations. Review conceptual workflows, ongoing employment dates and publication citations before release.

## Manual GitHub Pages release

The origin chaimabenabda2/portfolio is a project repository. Its expected Pages URL is https://chaimabenabda2.github.io/portfolio/. Hash navigation supports refreshing deep links such as /portfolio/#/projects/foam-scanner without server rewrites.

1. Confirm the personal account and review public content. After approval, commit the source, lockfile, public assets and workflow to main and push to the personal remote. Keep credentials, node_modules and dist out of Git.
2. Select Settings → Pages → Build and deployment → GitHub Actions in that repository. Check any github-pages environment approval rules.
3. In Actions select Deploy portfolio → Run workflow → main. The manual workflow tests, builds and uploads the browser directory, then deploys it using GitHub Pages. A push alone does not trigger this workflow.
4. Open the deployment URL and refresh a project detail page. If the repository changes, update the workflow repository guard, base path and Open Graph URL together.
