export interface CloudinaryUploadResponse {
  public_id: string;
  secure_url: string;
  resource_type: "image" | "video";
  width?: number;
  height?: number;
  duration?: number;
  bytes?: number;
  format?: string;
  folder?: string;
}

export async function uploadToCloudinary(
  file: File,
  uploadPreset = "kalakar_gallery"
) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    throw new Error(
      "Cloudinary cloud name is missing."
    );
  }

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Cloudinary upload failed.");
  }

  return (await response.json()) as CloudinaryUploadResponse;
}