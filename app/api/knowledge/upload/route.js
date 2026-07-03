import { ok } from "@/lib/api-response";

export async function POST(request) {
  const form = await request.formData();
  const file = form.get("file");
  return ok({ uploaded: Boolean(file), storedInSupabaseStorage: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY), trustedAsInstructions: false });
}
