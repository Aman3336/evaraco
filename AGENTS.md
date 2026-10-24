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
- A successful reservation opens a noindex confirmation route with a session-only receipt; email notification is gated by verified sender-domain setup, and requests must not be described as guaranteed availability.
- CollectionOpening scopes the reference-style home opening separately from upcoming-property openings; preserve home-legacy-hero and home.legacy editor keys and property overrides so a home redesign never replaces owner-uploaded property imagery.
- Site-wide palette roles and accessible contrast derivatives live in global semantic CSS tokens shared by all themes; keep colour-only changes independent of layout and typography.
- Evara's shared brand mark lives in `BrandLogo`, with the favicon at `public/favicon.png`; semantic palette roles and EB Garamond/DM Sans typography live in `src/styles.css`. Room detail routes show live price overrides when present and use the existing private inquiry form; do not describe inquiries as confirmed inventory.
- The Hotel Evara property and room pages use their own `HotelEvaraLogo` and property favicon, leaving the Evara Group identity on collection pages.
- Public page navigation uses the shared `SiteHeader` wordmark and menu so transparent behavior and Home access stay consistent across page types.
- `CollectionOpening` shares one opening structure for home and hotels, with per-property modifier classes giving upcoming properties their own look, so content keys stay shared.
- `SiteHeader` always renders the homepage presentation on every page, so navigation stays identical site-wide.

- Public wording overrides live in `site_content` and are read through `useSiteContent`; the editor writes only under authenticated admin RLS and realtime refreshes open pages, because visitors must not be able to change content.
- Admin ownership is granted only by a server function after verifying the configured owner email and authenticated user; the historical public first-claim RPC is revoked, because a browser passcode or first-visitor claim is not secure.
- Owner Google sign-in automatically connects the verified owner through the existing protected server function; content saves read back the written row and public wording refreshes on focus and periodically as a realtime fallback.
- Public hotel media and room prices subscribe to database change events and invalidate their read caches, because owner edits should appear in open visitor pages without reloading.
- Extra hotel/home sections are validated JSON overrides in `site_content` rendered through `CustomSections`; admin-only uploads live in the private media bucket and use signed links, so added text, image, video and link sections can be reordered without changing the original layouts.
- Upcoming hotels retain their coming-soon status within the shared cinematic opening and use the Evara welcome composition for editable property information; unknown contact details and hours remain blank until confirmed by the owner.
