import { ShortLink } from "../types";

const STORAGE_KEY = 'urlfirm_links_v1';

export const getStoredLinks = (): ShortLink[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load links", e);
    return [];
  }
};

export const saveLink = (link: ShortLink): ShortLink[] => {
  const links = getStoredLinks();
  const newLinks = [link, ...links];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newLinks));
  return newLinks;
};

export const deleteLink = (id: string): ShortLink[] => {
  const links = getStoredLinks().filter(l => l.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  return links;
};

export const incrementClicks = (id: string): ShortLink[] => {
  const links = getStoredLinks().map(l => {
    if (l.id === id) {
      return { ...l, clicks: l.clicks + 1 };
    }
    return l;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  return links;
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};