import { supabase } from "../../lib/supabase";

/** All admin pictures live in this public bucket, in a folder for each section. */
export const BUCKET = "course-images";

/**
 * Makes a photo small and light, then uploads it.
 * square: cuts the middle into a square, for portraits.
 * Gives back the public address of the picture.
 */
export async function uploadPicture(file: File, folder: string, square = false): Promise<string> {
  if (file.size > 15 * 1024 * 1024) throw new Error("This picture is above 15MB. Choose a smaller one.");

  const picture = await createImageBitmap(file);
  const side = Math.min(picture.width, picture.height);
  const cutWidth = square ? side : picture.width;
  const cutHeight = square ? side : picture.height;
  const scale = Math.min(1, (square ? 900 : 1400) / Math.max(cutWidth, cutHeight));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(cutWidth * scale);
  canvas.height = Math.round(cutHeight * scale);

  canvas.getContext("2d")!.drawImage(
    picture,
    (picture.width - cutWidth) / 2, (picture.height - cutHeight) / 2, cutWidth, cutHeight,
    0, 0, canvas.width, canvas.height,
  );
  picture.close();

  const blob = await new Promise<Blob>((done, fail) =>
    canvas.toBlob((result) => (result ? done(result) : fail(new Error("This picture could not be read."))), "image/webp", 0.86),
  );

  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.webp`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { cacheControl: "31536000", contentType: "image/webp", upsert: false });
  if (error) throw error;

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Deletes one of our own pictures. Pictures from other websites are left alone. */
export async function deletePicture(url: string) {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const at = url.indexOf(marker);
  if (at !== -1) await supabase.storage.from(BUCKET).remove([decodeURIComponent(url.slice(at + marker.length))]);
}
