import localStorage from "@/utils/localStorage";
import CryptoJS from "crypto-js";
const decrypt = (encryptedText: any) => {
  const customKey = localStorage.getValue("token") ?? "";
  try {
    // 确保自定义密钥长度为 16 字节（128 位）
    let keyHex = CryptoJS.enc.Utf8.parse(
      customKey.padEnd(16, "\0").substring(0, 16)
    );

    // 对加密文本进行 Base64 解码
    let encryptedHex = CryptoJS.enc.Base64.parse(encryptedText);

    // 执行 AES 解密操作
    let decrypted = CryptoJS.AES.decrypt({ ciphertext: encryptedHex }, keyHex, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });
    // 将解密结果转换为 UTF-8 字符串
    let decryptedText = decrypted?.toString(CryptoJS.enc.Utf8);

    // 分割时间戳和原始数据
    const parts = decryptedText.split("|", 2);

    if (parts.length !== 2) {
      throw new Error("Invalid encrypted data format");
    }
    return parts[1];
  } catch (error) {
    return '';
  }
};

// 解密用户信息
export const decryptUserInfo = () => {
  const userInfoEncrypt = localStorage?.getValue("userInfo") ?? {};
  const userInfoDecrypt = JSON.parse(decrypt(userInfoEncrypt));
  return userInfoDecrypt;
};

// 解密权限信息
export const decryptPermissionInfo = () => {
  const userInfoEncrypt = localStorage?.getValue("userRBAC") ?? {};
  if (userInfoEncrypt) {
    const userInfoDecrypt = JSON.parse(decrypt(userInfoEncrypt));
    return userInfoDecrypt;
  }
};
