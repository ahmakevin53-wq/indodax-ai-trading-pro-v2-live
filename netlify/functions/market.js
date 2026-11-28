
exports.handler = async function () {
  try {
    const response = await fetch(
      "https://api.indodax.com/api/v2/ticker/24hr"
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data Indodax");
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    };
  }
};
