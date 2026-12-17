import axios from 'axios';

export const uploadImageToImgBB = async (imageFile) => {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey || apiKey === 'your_imgbb_api_key_here') {
    throw new Error('ImageBB API Key is missing in .env.local!');
  }

  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await axios.post(
    `https://imgbb.com{apiKey}`,
    formData
  );

  if (response.data?.success) {
    return response.data.data.display_url;
  }
  throw new Error('Failed to upload image to ImageBB');
};
