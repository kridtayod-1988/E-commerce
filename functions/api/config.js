// GET /api/config — ธีมสี + สถานะปิดขาย + Turnstile site key (สำหรับหน้าร้าน)
import { json } from "../lib/http.js";
import { getSettings, publicTheme } from "../lib/settings.js";

export async function onRequestGet({ env }) {
  const settings = await getSettings(env);
  return json(
    {
      ok: true,
      theme: publicTheme(settings),
      closed: {
        enabled: Boolean(settings.shop?.closed_enabled),
        message: settings.shop?.closed_message || "",
      },
      // enabled จะเป็น true เฉพาะเมื่อครบทั้ง site_key + secret_key — ให้หน้าเว็บ/เซิร์ฟเวอร์สอดคล้องกัน
      turnstile: {
        enabled: Boolean(settings.turnstile?.enabled && settings.turnstile.site_key && settings.turnstile.secret_key),
        site_key: settings.turnstile?.site_key || "",
      },
    },
    200,
    { "cache-control": "public, max-age=60" }
  );
}
