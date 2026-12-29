// Sends one message through the Email Service. Retried if it fails; the message id stops duplicates.
// Settings: EMAIL_API_KEY (Email Service › API keys), FROM (on a verified domain), TO (your inbox).
export default async (request) => {
  const { id, body } = await request.json();
  const r = await fetch("https://email.api.xenkloud.com/api/v1/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.EMAIL_API_KEY}`, "content-type": "application/json", "idempotency-key": id },
    body: JSON.stringify({ from: process.env.FROM, to: process.env.TO, reply_to: body.email, subject: `Message from ${body.name ?? body.email}`, text: body.message }),
  });
  if (!r.ok) throw new Error(`Email Service answered ${r.status}`);
  return "sent";
};
