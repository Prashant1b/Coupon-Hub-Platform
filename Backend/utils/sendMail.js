const https = require("https");

exports.sendMail = (email, subject, text) => {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;

  if (!apiKey || !senderEmail) {
    throw new Error("Brevo email is not configured. Set BREVO_API_KEY and BREVO_SENDER_EMAIL.");
  }

  const payload = JSON.stringify({
    sender: {
      name: process.env.BREVO_SENDER_NAME || "CouponHub",
      email: senderEmail,
    },
    to: [{ email }],
    subject,
    textContent: text,
  });

  return new Promise((resolve, reject) => {
    const request = https.request({
      hostname: "api.brevo.com",
      path: "/v3/smtp/email",
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        "content-length": Buffer.byteLength(payload),
      },
    }, (response) => {
      let responseBody = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => { responseBody += chunk; });
      response.on("end", () => {
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve();
        } else {
          reject(new Error(`Brevo rejected the email (${response.statusCode}): ${responseBody}`));
        }
      });
    });

    request.on("error", reject);
    request.write(payload);
    request.end();
  });
};
