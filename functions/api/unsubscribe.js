export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return Response.json(
        { success: false, error: "Invalid email." },
        { status: 400 }
      );
    }

    const key = `email:${email}`;

    const value = JSON.stringify({
      email,
      unsubscribedAt: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") || "",
      ip: request.headers.get("cf-connecting-ip") || ""
    });

    await env.UNSUBS.put(key, value);

    return Response.json({ success: true });
  } catch (err) {
    return Response.json(
      { success: false, error: "Server error." },
      { status: 500 }
    );
  }
}
