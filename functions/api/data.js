export async function onRequestGet({ env }) {
  const raw = await env.BUDAPEST_DATA.get("main");
  return new Response(raw || JSON.stringify({ edits: {}, checks: {} }), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

export async function onRequestPost({ request, env }) {
  const supplied = request.headers.get("X-Edit-Password") || "";
  if (!env.EDIT_PASSWORD || supplied !== env.EDIT_PASSWORD) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { "Content-Type": "application/json" } });
  }
  let data;
  try { data = await request.json(); } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
  const safe = { edits: data.edits && typeof data.edits === "object" ? data.edits : {}, checks: data.checks && typeof data.checks === "object" ? data.checks : {} };
  await env.BUDAPEST_DATA.put("main", JSON.stringify(safe));
  return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
