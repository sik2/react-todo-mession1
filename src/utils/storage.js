export const getStorage = (key) => {
  try {
    const jsonItem = localStorage.getItem(key);
    if (!jsonItem) return null;
    return JSON.parse(jsonItem);
  } catch (error) {
    console.error("데이터를 가져오는데 에러발생.", error);
    return null;
  }
};

export const setStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("데이터를 저장하는데 에러발생", error);
  }
};
