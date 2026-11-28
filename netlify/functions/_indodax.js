

const crypto = require("crypto");

const BASE_URL = "https://api.indodax.com";

async function indodaxRequest(path, method = "GET", params = {}) {
  const apiKey = process.env.INDODAX_API_KEY;
  const secret = process.env.INDODAX_API_SECRET;

  if (!apiKey || !secret) {
    throw new Error("API Key atau Secret belum diatur.");
  }

  const data = {
    ...params,
    timestamp: Date.now(),
    recvWindow: 5000
  };

  const body = new URLSearchParams(data).toString();

  const signature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  const response = await fetch(`${BASE_URL}${path}${method === "GET" ? `?${body}` : ""}`, {
    method,
    headers: {
      "Accept": "application/json",
      "X-APIKEY": apiKey,
      "Sign": signature,
      ...(method === "POST" ? {
        "Content-Type": "application/x-www-form-urlencoded"
      } : {})
    },
    ...(method === "POST" ? { body } : {})
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.msg || "Indodax API error");
  }

  return result;
}

module.exports = { indodaxRequest };
