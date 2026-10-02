<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Imported Evara app conventions
- Pages live in `src/pages` and are mounted by thin route files in `src/routes` — keeps the imported codebase close to its original structure.
- Page/component code imports routing helpers from `@/lib/router-compat` (a React Router-shaped wrapper over TanStack Router) so imported code stays unchanged.
- The AI stay matcher runs as a server route at `src/routes/api/public/stay-match.ts` (replaces the original edge function).
- The hotel hero uses its own generated golden-hour image as the default but keeps the existing admin media override; this preserves media editing without changing other hotel imagery.
- Reservation requests are validated in a TanStack server function and stored privately with the server-only client; visitors must never be able to read guest contact details.
- The home collection hero layers a hosted reference-derived stone/floor detail over its architecture image; keeping the overlay scoped to that hero preserves other page imagery.
- Shared EvaraBrand and EvaraFooter own the public brand mark and compact footer; this keeps identity consistent across public pages without duplicating markup.
- Room detail pages reuse existing room data, admin media/pricing overrides and request-only ReserveFlow; there is no live inventory, so never present requests as confirmed availability.
