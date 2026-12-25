import "server-only";
import { v2 as cloudinary } from "cloudinary";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var ${name}.`);
  return value;
}

export const cloudName = requiredEnv("CLOUDINARY_CLOUD_NAME");
export const apiKey = requiredEnv("CLOUDINARY_API_KEY");
export const folder = requiredEnv("CLOUDINARY_FOLDER");
const apiSecret = requiredEnv("CLOUDINARY_API_SECRET");

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

export function signUploadParams(params: Record<string, string | number>) {
  return cloudinary.utils.api_sign_request(params, apiSecret);
}

const UPLOAD_PREFIX = `https://res.cloudinary.com/${cloudName}/image/upload/`;

function publicIdFromUrl(url: string): string | null {
  if (!url.startsWith(UPLOAD_PREFIX)) return null;

  return url
    .slice(UPLOAD_PREFIX.length)
    .replace(/^v\d+\//, "")
    .replace(/\.[a-z0-9]+$/i, "");
}

export async function deleteImage(url: string) {
  const publicId = publicIdFromUrl(url);
  if (!publicId?.startsWith(`${folder}/`)) return;

  try {
    await cloudinary.uploader.destroy(publicId, { invalidate: true });
  } catch (error) {
    console.error(`Cloudinary: could not delete ${publicId}`, error);
  }
}

const CV_PREFIX = `https://res.cloudinary.com/${cloudName}/raw/upload/`;

export async function deleteCv(url: string) {
  if (!url.startsWith(CV_PREFIX)) return;
  const publicId = url.slice(CV_PREFIX.length).replace(/^v\d+\//, "");
  if (!publicId.startsWith(`${folder}/`)) return;
  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "raw",
      invalidate: true,
    });
  } catch (error) {
    console.error(`Cloudinary: could not delete ${publicId}`, error);
  }
}
