import { get } from "@vercel/blob";

const imagePaths = {
  hero: "site-images/hero.jpg",
  about: "site-images/about.jpg",
};

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).send("Bu istek yöntemi desteklenmiyor.");
  }

  const slot = new URL(request.url || "/", "http://localhost").searchParams.get("slot");
  const pathname = imagePaths[slot];
  if (!pathname) return response.status(404).send("Fotoğraf bulunamadı.");

  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const blob = await get(pathname, { access: "private", useCache: false });
    if (!blob) return response.status(404).send("Fotoğraf bulunamadı.");

    const image = await new Response(blob.stream).arrayBuffer();
    response.setHeader("Content-Type", "image/jpeg");
    return response.status(200).send(Buffer.from(image));
  } catch (error) {
    console.error("Site fotoğrafı Vercel Blob üzerinden okunamadı:", error);
    return response.status(503).send("Fotoğraf yüklenemedi.");
  }
}
