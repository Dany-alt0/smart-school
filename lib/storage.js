export const STORAGE_KEYS = {
  users: "smart-school-users",
  currentUser: "smart-school-current-user",
  results: "smart-school-results",
};

export function readStoredValue(key, fallback) {
  const rawValue = window.localStorage.getItem(key);
  return rawValue === null ? fallback : JSON.parse(rawValue);
}

export function writeStoredValue(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}
