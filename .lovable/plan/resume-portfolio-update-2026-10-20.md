# Resume portfolio update

## What will change
- Present the new Prometheus Forge first-place result and reorder achievement cards within categories by impact; update the assistant's reference facts too.
- Strengthen the homepage summary and Class 10/Class 12 result descriptions, and bring the supplied school, leadership, skills, project, honors, and language details into the relevant existing pages without adding unsupported claims.
- Replace the skills display with descriptive, grouped capabilities, emphasizing AI-assisted developer workflows rather than listing prompt engineering as a standalone skill.
- Turn teacher testimonials into an accessible, continuously advancing carousel with manual controls and Persian translation toggles.
- Make the assistant recognize requests to go to site pages or homepage sections and navigate through validated internal links.
- Align glass-box reflections and hover glow with each item's existing accent color.

## Technical details
- Keep content in the current page/component sources and the assistant's existing `KNOWLEDGE_BASE` in `supabase/functions/chat/index.ts`.
- Use React Router routes plus explicit home-section anchors for navigation; validate destinations in the client before navigating.
- Preserve existing semantic design tokens, motion preferences, and the supplied resume wording where facts are user-provided.
- Deploy the updated `chat` edge function, then verify the preview build and key page interactions.
