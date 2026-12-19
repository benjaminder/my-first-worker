export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/api/hello") {
      return Response.json({ message: "سلام از Cloudflare Worker!" });
    }
    return new Response("Worker با موفقیت فعال است.", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
