export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/packages") {
      const { results } = await env.DB
        .prepare("SELECT id, category, package_name, price FROM packages WHERE active = 1 ORDER BY id")
        .all();

      return Response.json(results);
    }

    return env.ASSETS.fetch(request);
  }
};