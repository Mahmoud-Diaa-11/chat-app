export const uploadImage = async (file) => {
  const data = new FormData();

  data.append("file", file);
  data.append("upload_preset", "chat_upload");
  data.append("cloud_name", "damxtjuv5");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/damxtjuv5/image/upload",
    {
      method: "POST",
      body: data,
    },
  );

  const result = await res.json();

  return result.secure_url; // ده رابط الصورة النهائي
};
