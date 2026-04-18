export type DiamondStatus = "Available" | "Sold" | "Hold";
export type DiamondTag = "New Arrival" | "Hot Deal" | "";

export type Diamond = {
  id: string;
  name: string;
  type: "natural" | "lab-grown";
  shape: string;
  carat: number;
  color: string;
  clarity: string;
  cut: string;
  polish: string;
  symmetry: string;
  fluorescence: string;
  certification: "GIA" | "IGI";
  certificateNumber: string;
  price: string;
  status: DiamondStatus;
  tag: DiamondTag;
  imageUrl: string;
  imagePublicId?: string;
  videoUrl: string;
  videoPublicId?: string;
};

export type JewelryStatus = "Available" | "Sold" | "Hold";

export type Jewelry = {
  id: string;
  name: string;
  category: "Rings" | "Bracelets" | "Earrings" | "Necklaces";
  diamondType: "natural" | "lab-grown";
  goldType: "14K" | "18K" | "22K";
  description: string;
  size: string;
  imageUrl: string;
  imagePublicId?: string;
  videoUrl?: string;
  videoPublicId?: string;
  status: JewelryStatus;
  price?: number;
};

export type UploadedAsset = {
  url: string;
  publicId?: string;
  resourceType: "image" | "video";
  provider: "cloudinary" | "local";
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  country: string;
  whatsapp: string;
  message: string;
  createdAt: string;
};

export type SiteContent = {
  heroTitle: string;
  heroTagline: string;
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  contactWhatsApp: string;
  contactAddress: string;
};

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/$/, "");
const TOKEN_KEY = "luxe_admin_token";

const DEFAULT_SITE_CONTENT: SiteContent = {
  heroTitle: "Exquisite Natural & Lab-Grown Diamonds",
  heroTagline: "Direct from the world's diamond capital. Uncompromising quality, transparent sourcing, and master craftsmanship since 2008.",
  aboutText: "LUXEBYSUPERIOR is a premier diamond manufacturer and exporter headquartered in Surat, India — the diamond capital of the world. With decades of expertise in crafting both natural and lab-grown diamonds, we supply certified stones to retailers, jewelers, and collectors worldwide. Our commitment: uncompromising quality, transparent sourcing, and direct factory pricing. Every diamond that leaves our facility has been meticulously cut and polished by master artisans to maximize fire, brilliance, and scintillation.",
  contactEmail: "info@luxebysuperior.com",
  contactPhone: "+91 99999 99999",
  contactWhatsApp: "919999999999",
  contactAddress: "Surat, Gujarat, India",
};

const DEFAULT_DIAMONDS: Diamond[] = [];
const DEFAULT_JEWELRY: Jewelry[] = [];

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function notifyStoreUpdate() {
  window.dispatchEvent(new Event("luxe-storage-update"));
}

function getToken() {
  return sessionStorage.getItem(TOKEN_KEY) || "";
}

async function apiRequest<T>(path: string, options: RequestInit = {}, admin = false): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  if (admin) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function initializeStore() {
  try {
    const data = await apiRequest<{ diamonds: Diamond[]; jewelry: Jewelry[]; siteContent: SiteContent }>("/public/bootstrap");
    writeJSON("luxe_diamonds", data.diamonds || DEFAULT_DIAMONDS);
    writeJSON("luxe_jewelry", data.jewelry || DEFAULT_JEWELRY);
    writeJSON("luxe_site_content", { ...DEFAULT_SITE_CONTENT, ...(data.siteContent || {}) });
    notifyStoreUpdate();
  } catch {
    // Keep local cache fallback when API is unavailable.
  }
}

export async function refreshAdminData() {
  const data = await apiRequest<{
    diamonds: Diamond[];
    jewelry: Jewelry[];
    inquiries: Inquiry[];
    siteContent: SiteContent;
  }>("/admin/bootstrap", {}, true);

  writeJSON("luxe_diamonds", data.diamonds || DEFAULT_DIAMONDS);
  writeJSON("luxe_jewelry", data.jewelry || DEFAULT_JEWELRY);
  writeJSON("luxe_inquiries", data.inquiries || []);
  writeJSON("luxe_site_content", { ...DEFAULT_SITE_CONTENT, ...(data.siteContent || {}) });
  notifyStoreUpdate();
}

export async function adminLogin(username: string, password: string): Promise<boolean> {
  const result = await apiRequest<{ token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  sessionStorage.setItem(TOKEN_KEY, result.token);
  await refreshAdminData();
  return true;
}

export async function uploadAdminAsset(file: File): Promise<UploadedAsset> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE}/uploads`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Upload failed");
  }

  return response.json() as Promise<UploadedAsset>;
}

export function adminLogout() {
  sessionStorage.removeItem(TOKEN_KEY);
}

export const getDiamonds = (): Diamond[] => {
  const parsed = readJSON<Diamond[]>("luxe_diamonds", DEFAULT_DIAMONDS);
  return parsed.map((d) => ({
    polish: "",
    symmetry: "",
    fluorescence: "",
    price: "",
    status: "Available" as DiamondStatus,
    tag: "" as DiamondTag,
    videoUrl: "",
    ...d,
  }));
};

export const saveDiamonds = (diamonds: Diamond[]) => {
  writeJSON("luxe_diamonds", diamonds);
  notifyStoreUpdate();
  apiRequest("/admin/diamonds", {
    method: "PUT",
    body: JSON.stringify({ diamonds }),
  }, true).catch(() => undefined);
};

export async function saveDiamondsStrict(diamonds: Diamond[]) {
  writeJSON("luxe_diamonds", diamonds);
  notifyStoreUpdate();
  await apiRequest("/admin/diamonds", {
    method: "PUT",
    body: JSON.stringify({ diamonds }),
  }, true);
}

export const getJewelry = (): Jewelry[] => {
  const parsed = readJSON<Jewelry[]>("luxe_jewelry", DEFAULT_JEWELRY);
  return parsed.map((j) => ({
    goldType: "18K" as const,
    size: "",
    imageUrl: "",
    videoUrl: "",
    status: "Available" as JewelryStatus,
    ...j,
  }));
};

export const saveJewelry = (jewelry: Jewelry[]) => {
  writeJSON("luxe_jewelry", jewelry);
  notifyStoreUpdate();
  apiRequest("/admin/jewelry", {
    method: "PUT",
    body: JSON.stringify({ jewelry }),
  }, true).catch(() => undefined);
};

export async function saveJewelryStrict(jewelry: Jewelry[]) {
  writeJSON("luxe_jewelry", jewelry);
  notifyStoreUpdate();
  await apiRequest("/admin/jewelry", {
    method: "PUT",
    body: JSON.stringify({ jewelry }),
  }, true);
}

export const getInquiries = (): Inquiry[] => {
  return readJSON<Inquiry[]>("luxe_inquiries", []);
};

export const saveInquiries = (inquiries: Inquiry[]) => {
  writeJSON("luxe_inquiries", inquiries);
  notifyStoreUpdate();
  apiRequest("/admin/inquiries", {
    method: "PUT",
    body: JSON.stringify({ inquiries }),
  }, true).catch(() => undefined);
};

export const saveInquiry = async (inquiry: Omit<Inquiry, "id" | "createdAt">) => {
  const inquiries = getInquiries();
  const newInquiry: Inquiry = {
    ...inquiry,
    id: Math.random().toString(36).substring(7),
    createdAt: new Date().toISOString(),
  };
  writeJSON("luxe_inquiries", [newInquiry, ...inquiries]);
  notifyStoreUpdate();

  try {
    await apiRequest("/inquiries", {
      method: "POST",
      body: JSON.stringify(inquiry),
    });
  } catch {
    // Keep local fallback if server is unreachable.
  }
};

export const getSiteContent = (): SiteContent => {
  const data = readJSON<Partial<SiteContent>>("luxe_site_content", DEFAULT_SITE_CONTENT);
  return { ...DEFAULT_SITE_CONTENT, ...data };
};

export const saveSiteContent = (content: SiteContent) => {
  writeJSON("luxe_site_content", content);
  notifyStoreUpdate();
  apiRequest("/admin/site-content", {
    method: "PUT",
    body: JSON.stringify({ content }),
  }, true).catch(() => undefined);
};
