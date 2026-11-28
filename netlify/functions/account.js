

const { indodaxRequest } = require("./_indodax");

exports.handler = async function () {
  try {
    const result = await indodaxRequest("/api/v2/account");

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(result)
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
