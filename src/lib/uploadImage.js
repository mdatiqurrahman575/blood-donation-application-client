// export const uploadImageToImgBB = async (imageFile) => {
//   return new Promise((resolve, reject) => {
//     if (!imageFile) {
//       return reject(new Error('No image file selected'));
//     }

//     const reader = new FileReader();
//     reader.readAsDataURL(imageFile);

//     reader.onload = (event) => {
//       const img = new Image();
//       img.src = event.target.result;

//       img.onload = () => {
//         const canvas = document.createElement('canvas');
//         const maxWidth = 300;
//         const scaleSize = maxWidth / img.width;
//         canvas.width = maxWidth;
//         canvas.height = img.height * scaleSize;

//         const ctx = canvas.getContext('2d');
//         ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

//         // Compress image to lightweight JPEG URL so MongoDB stores it cleanly
//         const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
//         resolve(compressedBase64);
//       };

//       img.onerror = () => reject(new Error('Failed to process image'));
//     };

//     reader.onerror = () => reject(new Error('Failed to read image file'));
//   });
// };

export const uploadImageToImgBB = async (imageFile) => {
  return new Promise((resolve, reject) => {
    if (!imageFile) {
      return reject(new Error("No image file selected"));
    }

    const reader = new FileReader();
    reader.readAsDataURL(imageFile);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 100;
        const scaleSize = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = Math.round(img.height * scaleSize);

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.5);
        resolve(compressedBase64);
      };

      img.onerror = () => reject(new Error("Failed to process image"));
    };

    reader.onerror = () => reject(new Error("Failed to read image file"));
  });
};
