export function safeUrl(s) {
  try {
    const u = new URL(s || "");
    return ["http:", "https:"].includes(u.protocol) ? u.href : undefined;
  } catch {
    return undefined;
  }
}
