// POST /contact {"name", "email", "message"}: answers at once, and a queue sends the email.
export default async (request, context) => {
  if (request.method !== "POST") return new Response("Use POST", { status: 405 });
  const { name, email, message } = await request.json();
  if (!email?.includes("@") || !message) return Response.json({ error: "Add your email and a message." }, { status: 400 });
  await context.queue("emails").send({ name, email, message });
  return Response.json({ ok: true }, { status: 202 });
};
