// localStorage에서 읽기
export function getStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null; // 에러 발생시 null
  }
}

// localStorage에 저장
export function setStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
