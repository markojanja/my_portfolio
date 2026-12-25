import { getUploadSignature } from "@/app/(admin)/dashboard/projects/actions";

const MAX_BYTES = 10 * 1024 * 1024;

export async function uploadCv(file: File): Promise<string> {
  if (!file.type.startsWith("application/pdf"))
    throw new Error("Choose a PDF file.");
  if (file.size > MAX_BYTES) throw new Error("Use a PDF under 10 MB.");

  const { cloudName, apiKey, timestamp, folder, signature } =
    await getUploadSignature();

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", apiKey);
  body.append("timestamp", String(timestamp));
  body.append("folder", folder);
  body.append("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`,
    { method: "POST", body },
  );
  if (!response.ok) throw new Error("The CV didn't upload. Try again.");

  const data: { secure_url: string } = await response.json();
  return data.secure_url;
}
