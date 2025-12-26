import fileApi from "@/api/methods/file";

const getBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
// 处理流式图片
const getImageSrc = async (src: string) => {
  const url: any = await fileApi.getFileUrl(src);

  return url;
};

export { getBase64, getImageSrc };
