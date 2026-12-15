// İngilizce Defterim: yalnız Kokoro seslerinin toplu yüklenmesi. Gemini 2026-12-15'te çıkarıldı.
// Bu dosya Supabase'e yüklenen sürümün kaydıdır (verify_jwt: false).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-ing-anahtar, apikey, authorization, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const cevap = (govde: unknown, durum = 200) =>
  new Response(JSON.stringify(govde), { status: durum, headers: { ...CORS, "Content-Type": "application/json" } });

const kisalt = (s: unknown, n: number) => String(s ?? "").slice(0, n).trim();

// Herkese açık "ing-sesler" kovası: her metin <özet>.mp3 olarak saklanır.
const KOVA = "ing-sesler";
async function ozet(metin: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(metin));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// ---------- toplu ses yükleme (hazır içerik) ----------
// Yalnız ing_toplu_anahtar tablosunda özeti olan anahtarla çalışır; verilen mp3'ü <özet>.mp3 olarak koyar.
async function topluIzin(req: Request) {
  const anahtar = req.headers.get("x-ing-toplu") || "";
  if (anahtar.length < 20) return false;
  const url = Deno.env.get("SUPABASE_URL")!, servis = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const y = await fetch(`${url}/rest/v1/ing_toplu_anahtar?select=ozet&ozet=eq.${await ozet(anahtar)}`,
    { headers: { apikey: servis, Authorization: `Bearer ${servis}` } });
  return y.ok && (await y.json()).length === 1;
}
async function topluYukle(req: Request, g: Record<string, unknown>) {
  if (!(await topluIzin(req))) return cevap({ hata: "izin" }, 403);
  const metin = kisalt(g.metin, 1500).replace(/\s+/g, " ");
  if (!metin) return cevap({ hata: "istek" }, 400);
  const ad = await ozet(metin.toLowerCase());
  const veri = b64(String(g.mp3 || ""));
  if (veri.length < 500 || veri.length > 3_000_000) return cevap({ hata: "istek" }, 400);
  const url = Deno.env.get("SUPABASE_URL")!, servis = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const y = await fetch(`${url}/storage/v1/object/${KOVA}/${ad}.mp3`, {
    method: "POST", headers: { apikey: servis, Authorization: `Bearer ${servis}`, "Content-Type": "audio/mpeg", "x-upsert": "true", "cache-control": "max-age=31536000" }, body: veri,
  });
  if (!y.ok) return cevap({ hata: "depolama_" + y.status }, 502);
  return cevap({ tamam: true, ad: ad + ".mp3" });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return cevap({ hata: "yontem" }, 405);
  let g: Record<string, unknown>;
  try { g = await req.json(); } catch { return cevap({ hata: "istek" }, 400); }
  // Eski önbellekli istemciler hâlâ sorabilir: yapay zeka artık kapalı.
  if (g.tur === "durum") return cevap({ acik: false });
  if (g.tur === "toplu_yukle") return topluYukle(req, g);
  return cevap({ hata: "kapali" }, 410);
});
