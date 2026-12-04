# EON — Abhinav Yadav’s 3D portfolio

EON is my portfolio for AI systems, search engines, and experiments in software engineering. The homepage opens with a rotating mint wireframe torus knot. Move your pointer to change the viewing angle, or click to pulse the mesh. Visit `/experiments` to explore five sculptures and adjust rendering, color, and motion. The sculpture stays still when reduced motion is enabled.

## Explore the work

- **Project archive** — Visit `/projects` for my public GitHub repositories and curated case studies. The archive reads every page of repositories from GitHub, caches the results for 30 minutes, and uses a bundled snapshot if GitHub is unavailable.
- **Case studies** — Open a project to explore its architecture and technology choices. Graph-Agent covers graph-based reasoning, and Pumpkin explores search with BM25 and hybrid retrieval.
- **EON AI** — Use “Ask EON AI” on the homepage to ask about my background and projects.

## Run locally

With Node.js 22 and pnpm installed, run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local portfolio](http://localhost:3000). To test the production build, run `pnpm build` followed by `pnpm start`.

## Update the portfolio

| To change | Edit |
| --- | --- |
| Biography, social links, skills, and project case studies | [Portfolio configuration](src/config/portfolio.ts) |
| Shape, projection, color, and motion of the sculpture | [Canvas renderer](src/components/ui/StudioRenderer.tsx) |
| Repository fetching and cache behavior | [GitHub integration](src/lib/github.ts) |
| Repository list shown during a GitHub outage | [Bundled snapshot](src/config/public-repositories.json) |

The site uses Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, and Framer Motion. The sculpture uses the browser’s Canvas 2D API to draw a depth-sorted 3D mesh.

## Optional integrations

Set these server-side variables in `.env.local` for development or in the hosting environment for deployment.

| Feature | Variables |
| --- | --- |
| AI assistant provider | `OPENAI_API_KEY` or `GROQ_API_KEY`. Set `OPENAI_MODEL` to override the OpenAI model. |
| Public contact address | `NEXT_PUBLIC_CONTACT_EMAIL` |
| Contact form email delivery | `RESEND_API_KEY` and `CONTACT_NOTIFICATION_EMAIL` |
| GitHub profile and contribution calendar | `GITHUB_TOKEN` |
