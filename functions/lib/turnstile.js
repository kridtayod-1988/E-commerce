// ตรวจ Turnstile token กับ Cloudflare siteverify (ใช้ใน /api/checkout)
export async function verifyTurnstile(secret, token, ip = "") {
  if (!secret || !token) return false;
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip) form.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    });
    const data = await res.json().catch(() => ({}));
    return Boolean(data?.success);
  } catch {
    return false;
  }
}
