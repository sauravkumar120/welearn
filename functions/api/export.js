export async function onRequestGet(context) {
  const { request, env } = context;

  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) {
    return new Response("Unauthorized", { status: 401 });
  }

  let cursor = undefined;
  const emails = [];

  do {
    const list = await env.UNSUBS.list({
      prefix: "email:",
      cursor
    });

    for (const key of list.keys) {
      emails.push(key.name.replace("email:", ""));
    }

    cursor = list.cursor;

    if (list.list_complete) {
      break;
    }
  } while (cursor);

  return new Response(emails.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}
