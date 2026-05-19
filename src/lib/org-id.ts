export const ORG_STORAGE_KEY = "nonprofit-cyber-org-id";

export function getOrCreateExternalId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(ORG_STORAGE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(ORG_STORAGE_KEY, id);
  }
  return id;
}
