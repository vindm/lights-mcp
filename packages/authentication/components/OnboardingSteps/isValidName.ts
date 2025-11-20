export const isValidName = (value: string) => {
  const spamPatterns = [
    /^(?:https?:\/\/|www\.)/i,
    /(\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g
  ];
  return !spamPatterns.some((pattern) => pattern.test(value));
};
