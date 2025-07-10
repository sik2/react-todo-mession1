export const getStorage = (key, defaultValue = null) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

// localStorage에 데이터 저장하기
export const setStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};
