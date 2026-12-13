import { put } from "@vercel/blob";
import { authenticate, requireSameOrigin } from "../_lib/admin-auth.js";

const maxImageBytes = 2_500_000;
const allowedSlots = new Set(["hero", "about"]);

function decodeImage(value) {
  if (typeof value !== "string" || value.length > Math.ceil(maxImageBytes / 3) * 4 + 4
    || !/^[A-Za-z0-9+/]+={0,2}$/.test(value) || value.length % 4 !== 0) {
    return null;
  }

  const image = Buffer.from(value, "base64");
  if (image.length === 0 || image.length > maxImageBytes || image.toString("base64") !== value
    || image[0] !== 0xff || image[1] !== 0xd8 || image[2] !== 0xff) {
    return null;
  }
  return image;
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Bu istek yöntemi desteklenmiyor." });
  }
  if (!requireSameOrigin(request, response)) return;
  if (!authenticate(request, response)) return;
  response.setHeader("Cache-Control", "no-store");

  const { slot, image } = request.body || {};
  const buffer = decodeImage(image);
  if (!allowedSlots.has(slot) || !buffer) {
    return response.status(400).json({ error: "Geçerli bir JPG fotoğrafı seçin. En fazla 2,5 MB yüklenebilir." });
  }

  try {
    await put(`site-images/${slot}.jpg`, buffer, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "image/jpeg",
    });
    return response.status(200).json({ url: `/api/site-image?slot=${slot}` });
  } catch (error) {
    console.error("Site fotoğrafı Vercel Blob üzerine yüklenemedi:", error);
    return response.status(503).json({ error: "Fotoğraf yüklenemedi. Vercel Blob bağlantısını kontrol edin." });
  }
}
