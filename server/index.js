import { createServer } from "node:http";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT || 3001);
const dataDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "data");
const submissionsFile = path.join(dataDirectory, "submissions.jsonl");
const maxBodyBytes = 10 * 1024;
const maxFieldLengths = { name: 100, email: 254, message: 5000 };

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  let tooLarge = false;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodyBytes) {
      tooLarge = true;
      chunks.length = 0;
    } else if (!tooLarge) {
      chunks.push(chunk);
    }
  }

  if (tooLarge) {
    return { error: "Request body is too large.", statusCode: 413 };
  }

  try {
    return { value: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return { error: "Request body must be valid JSON.", statusCode: 400 };
  }
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;

  if (pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { status: "ok" });
    return;
  }

  if (pathname !== "/api/contact") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }

  if (!request.headers["content-type"]?.includes("application/json")) {
    sendJson(response, 415, { error: "Content-Type must be application/json." });
    return;
  }

  const bodyResult = await readJsonBody(request);
  if (bodyResult.error) {
    sendJson(response, bodyResult.statusCode, { error: bodyResult.error });
    return;
  }

  const body = bodyResult.value;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const website = typeof body?.website === "string" ? body.website.trim() : "";

  if (website) {
    sendJson(response, 202, { status: "received" });
    return;
  }

  if (!name || name.length > maxFieldLengths.name) {
    sendJson(response, 400, { error: "Name is required and must be 100 characters or fewer." });
    return;
  }

  if (
    !email ||
    email.length > maxFieldLengths.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    sendJson(response, 400, { error: "Enter a valid email address." });
    return;
  }

  if (!message || message.length > maxFieldLengths.message) {
    sendJson(response, 400, { error: "Message is required and must be 5000 characters or fewer." });
    return;
  }

  const submission = {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  };

  try {
    await mkdir(dataDirectory, { recursive: true });
    await appendFile(submissionsFile, `${JSON.stringify(submission)}\n`, { flag: "a" });
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    sendJson(response, 500, { error: "Unable to save your message right now." });
    return;
  }

  sendJson(response, 201, { status: "received" });
});

server.listen(port, process.env.HOST || "127.0.0.1", () => {
  console.log(`Contact API listening on http://${process.env.HOST || "127.0.0.1"}:${port}`);
});
