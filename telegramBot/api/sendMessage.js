export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message required" });

    const BOT_TOKEN = process.env.TELEGRAM_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
    });

    const data = await tgRes.json();
    if (!data.ok) return res.status(500).json({ error: data.description || "Telegram error" });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("SendMessage error:", err);
    return res.status(500).json({ error: err.message });
  }
}
