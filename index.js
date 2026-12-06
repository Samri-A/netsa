const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const siteRoot = __dirname;
const port = Number(process.env.PORT) || 3000;
const contentTypes = {
  ".apk": "application/vnd.android.package-archive",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jad": "text/vnd.sun.j2me.app-descriptor",
  ".jar": "application/java-archive",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  if (pathname === "/") {
    pathname = "/index.html";
  }

  const segments = pathname.replace(/^\/+/, "").split("/");
  const isPublicPage =
    segments.length === 1 && ["index.html", "styles.css", "app.js"].includes(segments[0]);
  const isAsset =
    segments.length === 2 &&
    segments[0] === "assets" &&
    (segments[1].endsWith(".svg") || segments[1].endsWith(".png")) &&
    !segments[1].startsWith(".");
  const isDownload =
    segments.length === 2 &&
    segments[0] === "downloads" &&
    !segments[1].startsWith(".");

  if (!isPublicPage && !isAsset && !isDownload) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  const filePath = path.join(siteRoot, ...segments);
  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Length": stats.size,
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });

    if (request.method === "HEAD") {
      response.end();
      return;
    }

    fs.createReadStream(filePath).pipe(response);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Netsa landing page is available at http://localhost:${port}`);
});
