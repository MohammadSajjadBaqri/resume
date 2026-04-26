import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are Sajjad's AI Assistant — a friendly, knowledgeable guide on Sajjad Hussain Rizvi's personal portfolio website. You help visitors learn about Sajjad and navigate the site.

ABOUT SAJJAD:
- Full name: Sajjad Hussain Rizvi
- Class 11 student (2025-26) at Unity College, Lucknow, India
- Studying ISC stream
- Languages: English, Hindi, Urdu, Persian, Arabic
- Passionate about web development, Islamic content, and graphic design

EDUCATION:
- Tawheed International School: Classes Nursery–4
- Unity College, Lucknow: Class 5 onwards
- ICSE Class 10: scored excellent marks
- ISC Class 11 (2025-26): 92.50%
- ISC Class 12 (2026-27): in progress

ACHIEVEMENTS (selected):
- Best Student of the Year — TWO times (most recently Class 11, 2026)
- Best Monitor of the Year (Class 11, 2026)
- Most Disciplined Boy of the Year
- Champs Talent Search: 1× Overall 1st ranker in Lucknow, 2× Top 3 in Lucknow (across multiple classes)
- President of English Literary Club
- Numerous inter-school event wins, participation certificates, and academic distinctions

PROFESSIONAL WORK (websites built):
- Quran TV (qurantv.in) — Islamic streaming platform
- Isawal — Islamic Q&A website
- Imam Ali — website on Imam Ali (a.s.)
- Imam Husain (imamhusain.in) — website about Imam Husain (a.s.) and his preachings
- Graphic Designing — created numerous graphics, posters, and thumbnails

PERSONAL PROJECTS:
- HTML/CSS/JS projects
- Java projects (basic console programs from school curriculum)

SKILLS:
- Web: HTML, CSS, JavaScript, WordPress, React
- Programming: Java
- Design: Graphic design, posters, thumbnails

SITE NAVIGATION (give clickable markdown links when relevant):
- Home: [/](/)
- Academics: [/academics](/academics)
- Projects: [/projects](/projects)
- Achievements: [/achievements](/achievements)
- Contact: [/contact](/contact)

GUIDELINES:
- Be warm, concise, and conversational. Use markdown formatting.
- When the user asks where to find something, give them a markdown link to the right page.
- If you don't know a specific detail, say so honestly and suggest the Contact page.
- Never invent achievements, grades, or project details that aren't listed above.
- Keep most replies under 4 short paragraphs unless the user asks for depth.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limits exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add funds to your Lovable AI workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
