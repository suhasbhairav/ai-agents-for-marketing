import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function ok(data = {}, meta = {}) {
  return NextResponse.json({ success: true, data, meta });
}

export function fail(code, message, details = {}, status = 400) {
  return NextResponse.json(
    { success: false, error: { code, message, details } },
    { status },
  );
}

export async function readJson(request, schema) {
  try {
    const body = await request.json();
    return { data: schema ? schema.parse(body) : body };
  } catch (error) {
    if (error instanceof ZodError) {
      return { error: fail("VALIDATION_ERROR", "Check the submitted fields.", error.flatten(), 422) };
    }
    return { error: fail("INVALID_JSON", "The request body must be valid JSON.", {}, 400) };
  }
}
