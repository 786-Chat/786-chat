/**
 * Uploads the original GIF bytes directly to Vercel Blob, never through a
 * Vercel Function request or a lossy still-image conversion.
 *
 * Token generation is gated by server-side administrator authentication and
 * bound to an existing branch. The server's verified completion callback
 * persists the resulting logo URL; this helper cannot change branch records.
 */
const MAX_GIF_BYTES = 10 * 1024 * 1024;
const BRANCH_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isAnimatedLogoFile(file: File | null | undefined): boolean {
  return Boolean(file && (file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif")));
}

export async function uploadBranchGifDirect(branchId: string, file: File): Promise<string> {
  if (!BRANCH_ID.test(branchId)) throw new Error("Invalid branch identifier");
  if (!isAnimatedLogoFile(file)) throw new Error("Select a GIF file");
  if (file.size < 1 || file.size > MAX_GIF_BYTES) {
    throw new Error("GIF must be less than 10 MB; no changes have been made to the logo.");
  }
  const signature = await file.slice(0, 6).text();
  if (signature !== "GIF89a" && signature !== "GIF87a") {
    throw new Error("This file is not a valid GIF image. Select an original .gif file.");
  }
  const { upload } = await import("@vercel/blob/client");
  // The UUID prevents accidental overwrites. The signed upload token enforces
  // the branch ID, file type, maximum size, and a random blob suffix.
  const pathname = `pest-control/branch-logos/${branchId}/${crypto.randomUUID()}.gif`;
  const blob = await upload(pathname, file, {
    access: "public",
    handleUploadUrl: "/api/branches/logo-direct-upload",
    clientPayload: JSON.stringify({branchId}),
    contentType: "image/gif",
  });
  if (!blob.url || !blob.url.startsWith("https://")) {
    throw new Error("The logo upload did not return a valid storage URL");
  }
  return blob.url;
}
