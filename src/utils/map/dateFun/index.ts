const disabledDateMap: any = {
  none: () => false,
  before: (current: Date) => current && current.valueOf() > Date.now() - 8.64e7,
  after: (current: Date) => current && current.valueOf() < Date.now() - 8.64e7,
};
export default disabledDateMap;
