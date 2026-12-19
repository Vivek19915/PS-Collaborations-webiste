import "server-only";
import { NextResponse } from "next/server";

/**
 * Largest JSON body a route accepts unless it asks for more. A job post (a few
 * text fields capped at 3,000 characters each) is well under this; blog posts
 * pass a larger limit. Route handlers have no body limit of their own, so
 * without this one huge request could exhaust the server's memory.
 */
const MAX_BODY_BYTES = 32 * 1024;

type BodyResult = { body: unknown; response?: never } | { body?: never; response: NextResponse };
type BytesResult = { bytes: Buffer; response?: never } | { bytes?: never; response: NextResponse };

function fail(status: number, error: string): { response: NextResponse } {
  return { response: NextResponse.json({ error }, { status }) };
}

/**
 * Reads a request body of at most `maxBytes`. Stops reading as soon as the
 * limit is passed, so an oversized body is never held in memory.
 */
export async function readBodyBytes(
  request: Request,
  maxBytes: number,
  tooLargeMessage = "This request is too large."
): Promise<BytesResult> {
  const tooLarge = () => fail(413, tooLargeMessage);
  if (Number(request.headers.get("content-length")) > maxBytes) return tooLarge();
  if (!request.body) return fail(400, "Invalid request body.");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return tooLarge();
      }
      chunks.push(value);
    }
  } catch {
    return fail(400, "Invalid request body.");
  }
  return { bytes: Buffer.concat(chunks) };
}

/** Reads a JSON request body, refusing anything that isn't JSON or is larger than `maxBytes`. */
export async function readJsonBody(request: Request, maxBytes = MAX_BODY_BYTES): Promise<BodyResult> {
  const type = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!type.startsWith("application/json")) {
    return fail(415, "Invalid request body.");
  }

  const read = await readBodyBytes(request, maxBytes);
  if (read.response) return read;
  try {
    return { body: JSON.parse(read.bytes.toString("utf8")) };
  } catch {
    return fail(400, "Invalid request body.");
  }
}
