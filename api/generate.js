export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metode tidak diizinkan" });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Kunci Gemini belum dipasang di Vercel"
    });
  }

  try {
    const { topic, duration, format, style, characters } = req.body || {};

    if (!topic || topic.length > 3000) {
      return res.status(400).json({
        error: "Masukkan ide video maksimal 3000 karakter"
      });
    }

    const prompt = `
Bertindaklah sebagai sutradara video edukasi profesional.
Buat rencana produksi video berdasarkan informasi berikut.

Ide: ${topic}
Durasi: ${duration || "90 detik"}
Format: ${format || "16:9"}
Gaya visual: ${style || "Animasi 3D"}
Karakter: ${characters || "Sesuai kebutuhan"}

Buat:
1. Judul video.
2. Naskah narasi Bahasa Indonesia.
3. Pembagian adegan sesuai durasi.
4. Dialog setiap adegan.
5. Prompt visual terperinci setiap adegan.
6. Arahan kamera dan gerakan karakter.
7. Konsistensi karakter dan lokasi.

Jangan mengaku sudah menghasilkan file video.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 4000
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: data.error?.message || "AI gagal memproses permintaan"
      });
    }

    const result = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n");

    return res.status(200).json({ result });

  } catch (error) {
    return res.status(500).json({
      error: "Terjadi kesalahan saat menghubungi AI"
    });
  }
}
