// Only /api/* reaches this code (run_worker_first); everything else is a static asset or the SPA index.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      return fetch(
        new Request(
          new URL(url.pathname + url.search, env.API_ORIGIN),
          request,
        ),
      );
    }
    return env.ASSETS.fetch(request);
  },
};
