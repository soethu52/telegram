// temporary memory
const mem = globalThis.__MEM__ || { messages: [] };
globalThis.__MEM__ = mem;

module.exports = async (req, res) => {
  if (req.method === "POST") {
    const update = req.body;

    const msg = update.message || update.edited_message || update.channel_post;
    if (msg && (msg.text || msg.caption)) {
      const text = msg.text || msg.caption;
      const user =
        (msg.from && (msg.from.username || msg.from.first_name)) || "Unknown";
      mem.messages.push({
        user,
        text,
        date: new Date().toISOString(),
      });

      // memory limit
      if (mem.messages.length > 100) mem.messages.shift();

      console.log("New message:", user, text);
    }

    res.setHeader("Content-Type", "application/json");
    return res.status(200).end(JSON.stringify({ ok: true }));
  }

  if (req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    return res.status(200).end(JSON.stringify({ messages: mem.messages }));
  }

  res.setHeader("Content-Type", "application/json");
  return res
    .status(405)
    .end(JSON.stringify({ message: "Method Not Allowed" }));
};
