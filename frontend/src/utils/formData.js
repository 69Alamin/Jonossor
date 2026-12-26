export const formData = (e) =>
  Object.fromEntries(
    Array.from(new FormData(e.currentTarget)).map(([k, v]) => [
      k,
      String(v).trim(),
    ]),
  );
