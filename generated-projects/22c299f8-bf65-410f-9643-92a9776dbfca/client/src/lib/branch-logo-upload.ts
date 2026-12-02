/**
 * Vercel Functions reject requests above their upload limit. Branch logos were
 * previously sent together with the branch form and persisted as base64 JSON,
 * so leave headroom for multipart overhead and old-style responses as well.
 *
 * GIFs (including animated GIFs) and SVGs are never flattened or transformed.
 * For larger PNG/JPEG files, reduce image dimensions in the browser.
 */
export const MAX_SAFE_BRANCH_LOGO_BYTES = 2_500_000;

export async function prepareBranchLogoUpload(file: File): Promise<File> {
  if (file.size <= MAX_SAFE_BRANCH_LOGO_BYTES) return file;

  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const isPng = file.type === "image/png" || extension === ".png";
  const isJpeg = file.type === "image/jpeg" || [".jpg", ".jpeg"].includes(extension);

  if (!isPng && !isJpeg) {
    throw new Error(
      "This logo is too large for the current upload limit. Animated GIF and SVG files must be under 2.5 MB; please choose a smaller file. Your branch details have not been changed."
    );
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Unable to read this logo. Please choose a smaller PNG or JPG image.");
  }

  try {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser cannot resize this image.");

    const mimeType = isPng ? "image/png" : "image/jpeg";
    const sizeSteps = [1600, 1200, 900, 650, 450, 300, 180];
    const originalMax = Math.max(bitmap.width, bitmap.height);
    for (const maxSide of sizeSteps) {
      const scale = Math.min(1, maxSide / originalMax);
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      const qualities = isPng ? [undefined] : [0.85, 0.7, 0.55];
      for (const quality of qualities) {
        const blob = await new Promise<Blob | null>((resolve) => {
          canvas.toBlob(resolve, mimeType, quality);
        });
        if (blob && blob.size > 0 && blob.size <= MAX_SAFE_BRANCH_LOGO_BYTES) {
          return new File([blob], file.name, {type: mimeType, lastModified: Date.now()});
        }
      }
    }

    throw new Error(
      "The logo is still too large after resizing. Please choose a smaller PNG or JPG image; no branch changes were sent."
    );
  } finally {
    bitmap.close?.();
  }
}
