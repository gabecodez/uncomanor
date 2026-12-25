import "../build";
import { resolve, sep } from "node:path";

const root = resolve("dist");
const server = Bun.serve({
  hostname: "127.0.0.1", port: Number(process.env.PORT || 3000),
  async fetch(request) {
    const path = new URL(request.url).pathname;
    const file = resolve(root, "." + path + (path.endsWith("/") ? "index.html" : ""));
    if (file.startsWith(root + sep)) {
      const asset = Bun.file(file);
      if (await asset.exists()) return new Response(asset);
    }
    return new Response(Bun.file("dist/404.html"), { status: 404 });
  }
});
console.log("Preview", server.url.href);
