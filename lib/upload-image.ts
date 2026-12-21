import { getUploadSignature } from "@/app/(admin)/dashboard/projects/actions";

const MAX_BYTES = 10 * 1024 * 1024;

export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > MAX_BYTES) throw new Error("Use an image under 10 MB.");

  const { cloudName, apiKey, timestamp, folder, signature } =
    await getUploadSignature();

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", apiKey);
  body.append("timestamp", String(timestamp));
  body.append("folder", folder);
  body.append("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body },
  );
  if (!response.ok) throw new Error("The image didn't upload. Try again.");

  const data: { secure_url: string } = await response.json();
  return data.secure_url;
}
