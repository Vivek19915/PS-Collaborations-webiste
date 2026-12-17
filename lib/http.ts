import "server-only";
import { NextResponse } from "next/server";

/**
 * Largest JSON body any route accepts. The biggest real payload is a job post
 * (a few text fields capped at 3,000 characters each), well under this.
 * Route handlers have no body limit of their own, so without this one huge
 * request could exhaust the server's memory.
 */
const MAX_BODY_BYTES = 32 * 1024;

type BodyResult = { body: unknown; response?: never } | { body?: never; response: NextResponse };

function fail(status: number, error: string): BodyResult {
  return { response: NextResponse.json({ error }, { status }) };
}

/**
 * Reads a JSON request body, refusing anything that isn't JSON or is larger
 * than MAX_BODY_BYTES. Stops reading as soon as the limit is passed, so an
 * oversized body is never held in memory.
 */
export async function readJsonBody(request: Request): Promise<BodyResult> {
  const type = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!type.startsWith("application/json")) {
    return fail(415, "Invalid request body.");
  }

  const tooLarge = () => fail(413, "This request is too large.");
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return tooLarge();
  if (!request.body) return fail(400, "Invalid request body.");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        return tooLarge();
      }
      chunks.push(value);
    }
  } catch {
    return fail(400, "Invalid request body.");
  }

  try {
    return { body: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return fail(400, "Invalid request body.");
  }
}
