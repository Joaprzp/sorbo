/// <reference types="@cloudflare/workers-types" />
import { conMeta, metaDeRuta } from "./meta";
import { respuestaQr } from "./qr";

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === "www.sorbolabs.com") {
      url.hostname = "sorbolabs.com";
      return Response.redirect(url.toString(), 301);
    }
    const qr = respuestaQr(url.pathname, url.origin);
    if (qr) return qr;
    const res = await env.ASSETS.fetch(request);
    const meta = metaDeRuta(url.pathname);
    const respuesta =
      meta && res.headers.get("content-type")?.includes("text/html")
        ? conMeta(res, meta)
        : res;
    // El QR es al portador y el cuestionario se comparte por enlace:
    // sus URLs y el acceso del staff no se indexan.
    if (
      url.pathname.startsWith("/canje/") ||
      url.pathname === "/staff" ||
      /^\/nido\/*$/.test(url.pathname)
    ) {
      const sinIndice = new Response(respuesta.body, respuesta);
      sinIndice.headers.set("X-Robots-Tag", "noindex, nofollow");
      return sinIndice;
    }
    return respuesta;
  },
} satisfies ExportedHandler<Env>;
