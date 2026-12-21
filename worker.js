// اختیاری: پاسخ خودکار واتساپ (Cloudflare Worker)
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "GET") {
      return url.searchParams.get("hub.verify_token") === env.VERIFY_TOKEN
        ? new Response(url.searchParams.get("hub.challenge"))
        : new Response("forbidden", { status: 403 });
    }
    const raw = await req.text();
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", enc.encode(env.APP_SECRET),
      { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const sig = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(raw)))]
      .map(b => b.toString(16).padStart(2, "0")).join("");
    if (req.headers.get("x-hub-signature-256") !== "sha256=" + sig)
      return new Response("forbidden", { status: 403 });

    const msg = JSON.parse(raw).entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (msg?.type === "text") {
      const id = msg.text.body.toUpperCase().match(/(JOB|SCH)-\d{6}/)?.[0];
      let reply = "سلام، به امت نت خوش آمدید. شناسه اعلان را بفرستید (مثلاً JOB-000001).";
      if (id) {
        const items = await (await fetch(env.DATA_URL)).json();
        reply = items.find(i => i.id === id)?.text || "این شناسه پیدا نشد.";
      }
      await fetch(`https://graph.facebook.com/v24.0/${env.PHONE_ID}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${env.WA_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to: msg.from, type: "text", text: { body: reply } })
      });
    }
    return new Response("ok");
  }
};
