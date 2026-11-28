

const { indodaxRequest } = require("./_indodax");

const ALLOWED = [
  "BTCIDR", "ETHIDR", "SOLIDR", "XRPIDR", "DOGEIDR"
];

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  if (process.env.LIVE_TRADING_ENABLED !== "true") {
    return { statusCode: 403, body: "Live trading masih terkunci." };
  }

  if (!process.env.BOT_ACCESS_PASSWORD ||
      event.headers["x-bot-password"] !== process.env.BOT_ACCESS_PASSWORD) {
    return { statusCode: 401, body: "Akses ditolak." };
  }

  try {
    const input = JSON.parse(event.body || "{}");
    const { symbol, side, price, quantity } = input;

    if (!ALLOWED.includes(symbol) ||
        !["BUY", "SELL"].includes(side)) {
      throw new Error("Pair atau arah order tidak diizinkan.");
    }

    const p = Number(price);
    const q = Number(quantity);
    const max = Number(process.env.MAX_ORDER_IDR || 50000);

    if (!Number.isFinite(p) || !Number.isFinite(q) ||
        p <= 0 || q <= 0 || p * q < 10000 ||
        p * q > max) {
      throw new Error("Nilai order di luar batas.");
    }

    const result = await indodaxRequest("/api/v2/order", "POST", {
      symbol,
      side,
      type: "LIMIT",
      price: String(price),
      quantity: String(quantity)
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result)
    };
  } catch (error) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: error.message })
    };
  }
};
