const validateList = [
  {
    value: "phone",
    label: "手机号校验",
  },
  {
    value: "email",
    label: "邮箱校验",
  },
  {
    value: "url",
    label: "URL校验",
  },
  {
    value: "plate",
    label: "车牌校验",
  },
  {
    value: "bank",
    label: "银行卡校验",
  },
  {
    value: "IP",
    label: "IP校验",
  },
  {
    value: "hex",
    label: "16进制校验",
  },
  {
    value: "number",
    label: "数字校验",
  },
  {
    value: "custom",
    label: "自定义类型校验",
  },
];

const validateMap: Record<any, any> = {
  custom: (value: string, pattern: string) => {
    const reg = new RegExp(pattern);
    return reg.test(value);
  },
  phone: (value: string) => {
    const reg = /^1[3-9]\d{9}$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  email: (value: string) => {
    const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  IP: (value: string) => {
    const reg =
      /^((25[0-5]|2[0-4]d|1d{2}|d{1,2}).){3}(25[0-5]|2[0-4]d|1d{2}|d{1,2})$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  hex: (value: string) => {
    const reg = /^[a-fA-F0-9]{6}$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  bank: (value: string) => {
    const reg =
      /^(?:62|88|99|19d{2}|4d{3}|5[1-5]d{2}|6d{3}|81d{2})d{10}|^62d{12,17}|^[0-9]{16,19}$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  number: (value: string) => {
    const reg = /^[0-9]*$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
  plate: (value: string) => {
    const reg =
      /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-HJ-NP-Z](([DF][A-HJ-NP-Z0-9][0-9]{4})|([0-9]{5}[DF]))$/;
    if (!reg.test(value)) {
      return Promise.reject();
    }
    return Promise.resolve();
  },
};
export { validateList, validateMap };
