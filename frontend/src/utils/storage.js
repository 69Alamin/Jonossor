export const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
