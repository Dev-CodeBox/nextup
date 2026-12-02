import cloudinary from "./cloudinary";

export async function uploadResume(file) {
  try {
    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "nextup/resumes",

            resource_type: "raw",

            public_id: `resume-${Date.now()}.pdf`,

            format: "pdf",

            access_mode: "public",
          },

          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          },
        )
        .end(buffer);
    });

    return result;
  } catch (error) {
    throw error;
  }
}
