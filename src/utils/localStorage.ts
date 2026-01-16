export default {
  async setValue(key: string, value: string) {
    if (typeof value == "object") {
      value = JSON.stringify(value);
    }
    return window?.localStorage?.setItem(key, value);
  },
  getValue(key: string) {
    const data = window?.localStorage?.getItem(key);
    if (data) {
      let value = data;
      if (
        (data.indexOf("{") === 0 || data.indexOf("[") === 0) &&
        data.indexOf(":") >= 0
      ) {
        value = JSON?.parse(data);
      }
      return value;
    } else {
      return null;
    }
  },
  cleanValue(key: string) {
    window?.localStorage?.removeItem(key);
  },
};
