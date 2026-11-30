import { getStore } from "@netlify/blobs";

// 在 Netlify 后台设置环境变量 STATS_KEY，然后访问 /stats.html 输入同样的口令
export default async (req) => {
  const key = new URL(req.url).searchParams.get("key");
  if (!process.env.STATS_KEY || key !== process.env.STATS_KEY) return new Response("forbidden", { status: 403 });
  const store = getStore("wbti");
  const { blobs } = await store.list();
  const out = {};
  await Promise.all(blobs.map(async (b) => { out[b.key] = Number(await store.get(b.key)) || 0; }));
  return Response.json(out);
};

export const config = { path: "/api/stats" };
