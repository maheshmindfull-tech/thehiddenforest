import { createStrategicLead } from "../api/strategicLead.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/lead") {
      if (request.method !== "POST") {
        return Response.json(
          { success: false, message: "Method not allowed" },
          { status: 405, headers: { Allow: "POST" } },
        );
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json(
          { success: false, message: "Invalid request." },
          { status: 400 },
        );
      }

      const result = await createStrategicLead(body);
      return Response.json(
        { success: result.success, message: result.message },
        { status: result.status },
      );
    }

    if (pathname.startsWith("/api/")) {
      return Response.json(
        { success: false, message: "Not found" },
        { status: 404 },
      );
    }

    return env.ASSETS.fetch(request);
  },
};
