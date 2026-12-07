// Forwards Boardroom requests to the existing Netlify function, which holds the API key.
// Set BOARDROOM_ORIGIN in Cloudflare Pages > Settings > Variables, e.g. https://your-project.netlify.app
export async function onRequestPost({ request, env }) {
  if (!env.BOARDROOM_ORIGIN) {
    return Response.json({ error: "The Boardroom is being set up. Please try again shortly." }, { status: 503 });
  }
  const r = await fetch(env.BOARDROOM_ORIGIN.replace(/\/$/, "") + "/api/boardroom", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: await request.text(),
  });
  return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") || "application/json" } });
}
