export interface PerformanceUploadResponse {
  public_id: string;
  secure_url: string;
  resource_type: "video";
  duration?: number;
  bytes?: number;
  format?: string;
  width?: number;
  height?: number;
}

export async function uploadPerformance(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  formData.append(
    "upload_preset",
    "kalakar_gallery"
  );

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    throw new Error(
      "Cloudinary cloud name is missing."
    );
  }

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Video upload failed.");
  }

  return (await response.json()) as PerformanceUploadResponse;
}