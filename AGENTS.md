# Marco Serrano Portfolio

Next.js 15 App Router static-export portfolio (`output: "export"`) styled with Tailwind CSS v4.

## Commands

- `npm run dev` - Run local Next.js development server
- `npm run build` - Build static export into `out/`
- `npm run lint` - TypeScript check (`tsc --noEmit`)
- `npm run format` - Format codebase with `oxfmt`

## Project Structure

- `app/layout.tsx` - Root layout, `next/font/google` (`Inter`, `JetBrains_Mono`), pre-hydration theme script, optional GoatCounter
- `app/page.tsx` - Homepage JSON-LD and `PortfolioShell`
- `app/work/[slug]/page.tsx` - Static case study routes generated from `content/projects.ts`
- `app/resume/page.tsx` - Standalone printable resume route
- `app/error.tsx` & `app/not-found.tsx` - Route error boundary and 404 page
- `app/globals.css` - Tailwind CSS v4 import, Light (`ios`) / Dark (`dark`) semantic design tokens, desktop OS and print styles
- `components/DesktopExperience.tsx` - Full-viewport desktop OS workspace, labeled dock, and app views
- `components/DesktopWindow.tsx` - Clamped movable/resizable window container with accessible 24px controls
- `components/Chat.tsx` - Scripted Gon guide (used inside Desktop OS and as the mobile shell)
- `components/MusicPlayer.tsx` - Compact HTML5 audio player using same-origin `/music/*` or direct HTTPS previews (no dynamic script injection)
- `components/CaseStudyView.tsx` - Shared editorial case study layout with live project links
- `components/ResumeView.tsx` - Shared printable resume layout
- `components/ContactForm.tsx` - Formspree brief form with automatic direct-email/Calendly fallback
- `components/Icons.tsx` - Single source of truth for app and social SVG glyphs
- `content/projects.ts` - Project metadata, live URLs, and structured case studies
- `content/conversation.ts` - Gon script nodes, desktop copy, Notes content, and social URLs
- `content/resume.ts` - Resume data
- `content/playlist.ts` - Music player tracks
- `lib/theme.ts` - Unified Light/Dark theme persistence and sync hook
- `lib/site.ts` & `lib/tracking.ts` - Site metadata constants and privacy-respecting GoatCounter wrapper
- `public/_headers` - Netlify CSP and security headers

## Environment Variables

- `NEXT_PUBLIC_FORMSPREE_ID` (optional) - Enables the inline contact form; when omitted, `ContactForm` displays direct email + Calendly links
- `NEXT_PUBLIC_GOATCOUNTER_CODE` (optional) - Enables privacy-first analytics
