import { getStore } from "@netlify/blobs";

// 匿名计数：只记事件名、球格代码和日期，不记任何个人信息
const OK = ["view", "start", "q", "finish", "share", "copy", "match"];

export default async (req) => {
  if (req.method !== "POST") return new Response("ok");
  let b = {};
  try { b = JSON.parse(await req.text()); } catch { return new Response("bad", { status: 400 }); }
  const e = String(b.e || "").replace(/[^a-z_0-9]/gi, "").slice(0, 12);
  const c = String(b.c || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 8);
  if (!OK.includes(e)) return new Response("skip");
  const day = new Date().toISOString().slice(0, 10);
  const keys = ["all:" + e + (e === "q" ? ":" + c : ""), "day:" + day + ":" + e];
  if (e === "finish" && /^[A-Z]{4}$/.test(c)) keys.push("type:" + c);
  const store = getStore("wbti");
  await Promise.all(keys.map(async (k) => {
    const v = Number(await store.get(k)) || 0;
    await store.set(k, String(v + 1));
  }));
  return new Response("ok");
};

export const config = { path: "/api/track" };
