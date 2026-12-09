import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const manifest = readFileSync(new URL("./manifest.json", import.meta.url));
const host = "127.0.0.1";
const port = 8765;

const server = createServer((request, response) => {
  if (request.url !== "/manifest.json") {
    response.writeHead(404).end();
    return;
  }

  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Cache-Control": "no-store",
  };

  if (request.method === "OPTIONS") {
    if (request.headers["access-control-request-private-network"] === "true") {
      headers["Access-Control-Allow-Private-Network"] = "true";
    }
    response.writeHead(204, headers).end();
    return;
  }

  if (request.method !== "GET") {
    response.writeHead(405, { ...headers, Allow: "GET, OPTIONS" }).end();
    return;
  }

  response.writeHead(200, {
    ...headers,
    "Content-Type": "application/json; charset=utf-8",
  }).end(manifest);
});

server.listen(port, host, () => {
  console.log(`http://${host}:${port}/manifest.json`);
});
