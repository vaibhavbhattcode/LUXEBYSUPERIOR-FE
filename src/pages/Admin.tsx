import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  getDiamonds, saveDiamondsStrict, getJewelry, saveJewelryStrict,
  getInquiries, saveInquiries, getSiteContent, saveSiteContent,
  adminLogin, adminLogout, refreshAdminData, uploadAdminAsset,
  Diamond, Jewelry, Inquiry, SiteContent
} from "@/lib/store";
import { appendMediaUrls, joinMediaUrls, splitMediaUrls } from "@/lib/media";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard, Gem, FlaskConical, Sparkles, MessageSquare,
  Settings, LogOut, Plus, Pencil, Trash2, X, ChevronRight,
  Menu, AlertCircle, CheckCircle, Search, Download, Upload
} from "lucide-react";

type Section = 'dashboard' | 'natural' | 'lab' | 'jewelry' | 'inquiries' | 'content';

const NAV_ITEMS: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'natural', label: 'Natural Diamonds', icon: <Gem size={18} /> },
  { id: 'lab', label: 'Lab-Grown Diamonds', icon: <FlaskConical size={18} /> },
  { id: 'jewelry', label: 'Jewelry', icon: <Sparkles size={18} /> },
  { id: 'inquiries', label: 'Inquiries', icon: <MessageSquare size={18} /> },
  { id: 'content', label: 'Site Content', icon: <Settings size={18} /> },
];

function StatCard({ label, value, sub }: { label: string; value: number | string; sub?: string }) {
  return (
    <div className="bg-[#111] border border-[#c9a84c]/20 p-6 hover:border-[#c9a84c]/50 transition-colors">
      <div className="text-[#c9a84c] font-serif text-4xl mb-1">{value}</div>
      <div className="text-white/90 text-sm uppercase tracking-widest">{label}</div>
      {sub && <div className="text-white/40 text-xs mt-1">{sub}</div>}
    </div>
  );
}

const emptyDiamond = (type: 'natural' | 'lab-grown'): Omit<Diamond, 'id'> => ({
  name: '',
  type,
  shape: 'Round',
  carat: 0.5,
  color: 'D',
  clarity: 'VS1',
  cut: 'Excellent',
  polish: 'Excellent',
  symmetry: 'Excellent',
  fluorescence: 'None',
  certification: 'GIA',
  certificateNumber: '',
  price: '',
  status: 'Available',
  tag: '',
  imageUrl: '',
  imagePublicId: '',
  videoUrl: '',
  videoPublicId: '',
});

const emptyJewelry = (): Omit<Jewelry, 'id'> => ({
  name: '',
  category: 'Rings',
  diamondType: 'natural',
  goldType: '18K',
  description: '',
  size: '',
  imageUrl: '',
  imagePublicId: '',
  videoUrl: '',
  videoPublicId: '',
  status: 'Available',
});

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-white/50 text-xs uppercase tracking-widest">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "bg-[#0a0a0a] border border-[#c9a84c]/20 text-white px-3 py-2 text-sm w-full focus:outline-none focus:border-[#c9a84c]/60 transition-colors rounded-none";
const selectCls = `${inputCls} cursor-pointer`;

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/$/, "");
const API_ORIGIN = API_BASE.replace(/\/api$/, "");

function resolveMediaUrl(url: string) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return `${API_ORIGIN}${url}`;
  return `${API_ORIGIN}/${url}`;
}

function DiamondForm({
  initial,
  type,
  onSave,
  onCancel,
}: {
  initial?: Diamond;
  type: 'natural' | 'lab-grown';
  onSave: (d: Diamond) => void;
  onCancel: () => void;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState<Omit<Diamond, 'id'>>(
    initial ? { ...initial } : emptyDiamond(type)
  );
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const set = (k: keyof typeof form, v: string | number) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const validate = (): boolean => {
    const newErrors: {[key: string]: string} = {};
    if (!form.certificateNumber.trim()) newErrors.certificateNumber = 'Certificate number is required';
    if (form.carat <= 0) newErrors.carat = 'Carat must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast({ title: 'Please fix errors', variant: 'destructive' });
      return;
    }
    const auto = form.name || `${form.carat}ct ${form.shape}`;
    onSave({ ...form, name: auto, id: initial?.id || Math.random().toString(36).substring(2) });
  };

  const handleMediaUpload = async (kind: 'image' | 'video', files: FileList | null) => {
    if (!files || files.length === 0) return;

    try {
      if (kind === 'image') setUploadingImage(true);
      else setUploadingVideo(true);

      const nextUrls: string[] = [];
      const nextPublicIds: string[] = [];

      for (const file of Array.from(files)) {
        const result = await uploadAdminAsset(file);
        nextUrls.push(result.url);
        if (result.publicId) nextPublicIds.push(result.publicId);
      }

      if (kind === 'image') {
        setForm(prev => ({
          ...prev,
          imageUrl: appendMediaUrls(prev.imageUrl, nextUrls),
          imagePublicId: appendMediaUrls(prev.imagePublicId || '', nextPublicIds),
        } as Omit<Diamond, 'id'>));
      } else {
        setForm(prev => ({
          ...prev,
          videoUrl: appendMediaUrls(prev.videoUrl, nextUrls),
          videoPublicId: appendMediaUrls(prev.videoPublicId || '', nextPublicIds),
        } as Omit<Diamond, 'id'>));
      }

      toast({ title: 'Upload complete', description: `${files.length} file${files.length > 1 ? 's' : ''} uploaded successfully.` });
    } catch {
      toast({ title: 'Upload failed', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setUploadingImage(false);
      setUploadingVideo(false);
    }
  };

  const removeMediaAt = (kind: 'image' | 'video', index: number) => {
    setForm((prev) => {
      const urlKey = kind === 'image' ? 'imageUrl' : 'videoUrl';
      const publicIdKey = kind === 'image' ? 'imagePublicId' : 'videoPublicId';
      const nextUrls = splitMediaUrls(prev[urlKey]);
      const nextPublicIds = splitMediaUrls(prev[publicIdKey] || '');

      nextUrls.splice(index, 1);
      if (nextPublicIds[index] !== undefined) nextPublicIds.splice(index, 1);

      return {
        ...prev,
        [urlKey]: joinMediaUrls(nextUrls),
        [publicIdKey]: joinMediaUrls(nextPublicIds),
      } as Omit<Diamond, 'id'>;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <FieldRow label="Shape">
          <select className={selectCls} value={form.shape} onChange={e => set('shape', e.target.value)}>
            {['Round','Oval','Princess','Emerald','Cushion','Pear','Marquise','Radiant','Asscher','Heart'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </FieldRow>
        <FieldRow label="Carat">
          <input type="number" step="0.01" min="0.01" className={`${inputCls} ${errors.carat ? 'border-red-500' : ''}`} value={form.carat}
            onChange={e => set('carat', parseFloat(e.target.value) || 0)} />
          {errors.carat && <span className="text-red-400 text-xs">{errors.carat}</span>}
        </FieldRow>
        <FieldRow label="Color">
          <select className={selectCls} value={form.color} onChange={e => set('color', e.target.value)}>
            {['D','E','F','G','H','I','J','K','L','M'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Clarity">
          <select className={selectCls} value={form.clarity} onChange={e => set('clarity', e.target.value)}>
            {['FL','IF','VVS1','VVS2','VS1','VS2','SI1','SI2','I1','I2'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Cut">
          <select className={selectCls} value={form.cut} onChange={e => set('cut', e.target.value)}>
            {['Ideal','Excellent','Very Good','Good','Fair'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Polish">
          <select className={selectCls} value={form.polish} onChange={e => set('polish', e.target.value)}>
            {['Excellent','Very Good','Good','Fair'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Symmetry">
          <select className={selectCls} value={form.symmetry} onChange={e => set('symmetry', e.target.value)}>
            {['Excellent','Very Good','Good','Fair'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Fluorescence">
          <select className={selectCls} value={form.fluorescence} onChange={e => set('fluorescence', e.target.value)}>
            {['None','Faint','Medium','Strong','Very Strong'].map(c => <option key={c}>{c}</option>)}
          </select>
        </FieldRow>
        <FieldRow label="Certification">
          <select className={selectCls} value={form.certification} onChange={e => set('certification', e.target.value as 'GIA'|'IGI')}>
            <option>GIA</option>
            <option>IGI</option>
          </select>
        </FieldRow>
        <FieldRow label="Certificate No. *">
          <input type="text" required className={`${inputCls} ${errors.certificateNumber ? 'border-red-500' : ''}`} value={form.certificateNumber}
            onChange={e => set('certificateNumber', e.target.value)} placeholder="e.g. 1234567890" />
          {errors.certificateNumber && <span className="text-red-400 text-xs">{errors.certificateNumber}</span>}
        </FieldRow>
        <FieldRow label="Price (optional)">
          <input type="text" className={inputCls} value={form.price}
            onChange={e => set('price', e.target.value)} placeholder="e.g. $4,500" />
        </FieldRow>
        <FieldRow label="Status">
          <select className={selectCls} value={form.status} onChange={e => set('status', e.target.value as Diamond['status'])}>
            <option>Available</option>
            <option>Sold</option>
            <option>Hold</option>
          </select>
        </FieldRow>
        <FieldRow label="Tag">
          <select className={selectCls} value={form.tag} onChange={e => set('tag', e.target.value as Diamond['tag'])}>
            <option value="">None</option>
            <option>New Arrival</option>
            <option>Hot Deal</option>
          </select>
        </FieldRow>
        <FieldRow label="Image URL">
          <input type="text" className={inputCls} value={form.imageUrl}
            onChange={e => setForm(prev => ({ ...prev, imageUrl: e.target.value, imagePublicId: '' } as Omit<Diamond, 'id'>))} placeholder="https://..." />
          {splitMediaUrls(form.imageUrl).length > 0 ? (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {splitMediaUrls(form.imageUrl).map((url, index) => (
                <div key={`${url}-${index}`} className="relative group">
                  <img
                    src={resolveMediaUrl(url)}
                    alt={`Diamond preview ${index + 1}`}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="h-20 w-full rounded object-cover border border-[#c9a84c]/30"
                  />
                  <button
                    type="button"
                    onClick={() => removeMediaAt('image', index)}
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 border border-white/30 text-white/80 hover:text-red-400 hover:border-red-400 transition-colors flex items-center justify-center"
                    aria-label={`Remove image ${index + 1}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          <div className="flex gap-2 items-center">
            <input type="file" multiple accept="image/*" onChange={e => handleMediaUpload('image', e.target.files)} className="text-xs text-white/60" />
            <button type="button" onClick={() => setForm(prev => ({ ...prev, imageUrl: '', imagePublicId: '' }))} className="text-xs uppercase tracking-widest text-white/50 hover:text-white/80">Clear</button>
          </div>
          {uploadingImage && <span className="text-xs text-primary">Uploading image...</span>}
        </FieldRow>
        <FieldRow label="Video URL">
          <input type="text" className={inputCls} value={form.videoUrl}
            onChange={e => setForm(prev => ({ ...prev, videoUrl: e.target.value, videoPublicId: '' } as Omit<Diamond, 'id'>))} placeholder="https://..." />
          {splitMediaUrls(form.videoUrl).length > 0 ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              {splitMediaUrls(form.videoUrl).map((url, index) => (
                <div key={`${url}-${index}`} className="relative group">
                  <video
                    src={resolveMediaUrl(url)}
                    controls
                    className="h-24 w-full rounded object-cover border border-[#c9a84c]/30 bg-black"
                  />
                  <button
                    type="button"
                    onClick={() => removeMediaAt('video', index)}
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 border border-white/30 text-white/80 hover:text-red-400 hover:border-red-400 transition-colors flex items-center justify-center"
                    aria-label={`Remove video ${index + 1}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          <div className="flex gap-2 items-center">
            <input type="file" multiple accept="video/*" onChange={e => handleMediaUpload('video', e.target.files)} className="text-xs text-white/60" />
            <button type="button" onClick={() => setForm(prev => ({ ...prev, videoUrl: '', videoPublicId: '' }))} className="text-xs uppercase tracking-widest text-white/50 hover:text-white/80">Clear</button>
          </div>
          {uploadingVideo && <span className="text-xs text-primary">Uploading video...</span>}
        </FieldRow>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-6 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest hover:bg-[#e8c96b] transition-colors">
          {initial ? 'Update Diamond' : 'Add Diamond'}
        </button>
        <button type="button" onClick={onCancel} className="px-6 py-2 border border-white/20 text-white/70 text-xs uppercase tracking-widest hover:border-white/50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}

function JewelryForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Jewelry;
  onSave: (j: Jewelry) => void;
  onCancel: () => void;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState<Omit<Jewelry, 'id'>>(initial ? { ...initial } : emptyJewelry());
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  
  const set = (k: keyof typeof form, v: string) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const validate = (): boolean => {
    const newErrors: {[key: string]: string} = {};
    if (!form.name.trim()) newErrors.name = 'Product name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast({ title: 'Please fix errors', variant: 'destructive' });
      return;
    }
    onSave({ ...form, id: initial?.id || Math.random().toString(36).substring(2) });
  };

  const handleMediaUpload = async (kind: 'image' | 'video', files: FileList | null) => {
    if (!files || files.length === 0) return;

    try {
      if (kind === 'image') setUploadingImage(true);
      else setUploadingVideo(true);

      const nextUrls: string[] = [];
      const nextPublicIds: string[] = [];
      for (const file of Array.from(files)) {
        const result = await uploadAdminAsset(file);
        nextUrls.push(result.url);
        if (result.publicId) nextPublicIds.push(result.publicId);
      }

      if (kind === 'image') {
        setForm(prev => ({
          ...prev,
          imageUrl: appendMediaUrls(prev.imageUrl, nextUrls),
          imagePublicId: appendMediaUrls(prev.imagePublicId || '', nextPublicIds),
        } as Omit<Jewelry, 'id'>));
      } else {
        setForm(prev => ({
          ...prev,
          videoUrl: appendMediaUrls(prev.videoUrl || '', nextUrls),
          videoPublicId: appendMediaUrls(prev.videoPublicId || '', nextPublicIds),
        } as Omit<Jewelry, 'id'>));
      }

      toast({ title: 'Upload complete', description: `${files.length} file${files.length > 1 ? 's' : ''} uploaded successfully.` });
    } catch {
      toast({ title: 'Upload failed', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setUploadingImage(false);
      setUploadingVideo(false);
    }
  };

  const removeMediaAt = (kind: 'image' | 'video', index: number) => {
    setForm((prev) => {
      const urlKey = kind === 'image' ? 'imageUrl' : 'videoUrl';
      const publicIdKey = kind === 'image' ? 'imagePublicId' : 'videoPublicId';
      const nextUrls = splitMediaUrls(prev[urlKey] || '');
      const nextPublicIds = splitMediaUrls(prev[publicIdKey] || '');

      nextUrls.splice(index, 1);
      if (nextPublicIds[index] !== undefined) nextPublicIds.splice(index, 1);

      return {
        ...prev,
        [urlKey]: joinMediaUrls(nextUrls),
        [publicIdKey]: joinMediaUrls(nextPublicIds),
      } as Omit<Jewelry, 'id'>;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <FieldRow label="Product Name *">
          <input required className={`${inputCls} ${errors.name ? 'border-red-500' : ''}`} value={form.name}
            onChange={e => set('name', e.target.value)} placeholder="e.g. Classic Solitaire Ring" />
          {errors.name && <span className="text-red-400 text-xs">{errors.name}</span>}
        </FieldRow>
        <FieldRow label="Category">
          <select className={selectCls} value={form.category} onChange={e => set('category', e.target.value as Jewelry['category'])}>
            <option>Rings</option>
            <option>Bracelets</option>
            <option>Earrings</option>
            <option>Necklaces</option>
          </select>
        </FieldRow>
        <FieldRow label="Diamond Type">
          <select className={selectCls} value={form.diamondType} onChange={e => set('diamondType', e.target.value as Jewelry['diamondType'])}>
            <option value="natural">Natural</option>
            <option value="lab-grown">Lab-Grown</option>
          </select>
        </FieldRow>
        <FieldRow label="Gold Type">
          <select className={selectCls} value={form.goldType} onChange={e => set('goldType', e.target.value as Jewelry['goldType'])}>
            <option>14K</option>
            <option>18K</option>
            <option>22K</option>
          </select>
        </FieldRow>
        <FieldRow label="Size">
          <input className={inputCls} value={form.size}
            onChange={e => set('size', e.target.value)} placeholder="e.g. 6 or 7 inches" />
        </FieldRow>
        <FieldRow label="Status">
          <select className={selectCls} value={form.status} onChange={e => set('status', e.target.value as Jewelry['status'])}>
            <option>Available</option>
            <option>Sold</option>
            <option>Hold</option>
          </select>
        </FieldRow>
        <FieldRow label="Image URL">
          <input className={inputCls} value={form.imageUrl}
            onChange={e => setForm(prev => ({ ...prev, imageUrl: e.target.value, imagePublicId: '' } as Omit<Jewelry, 'id'>))} placeholder="https://..." />
          {splitMediaUrls(form.imageUrl).length > 0 ? (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {splitMediaUrls(form.imageUrl).map((url, index) => (
                <div key={`${url}-${index}`} className="relative group">
                  <img
                    src={resolveMediaUrl(url)}
                    alt={`Jewelry preview ${index + 1}`}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="h-20 w-full rounded object-cover border border-[#c9a84c]/30"
                  />
                  <button
                    type="button"
                    onClick={() => removeMediaAt('image', index)}
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 border border-white/30 text-white/80 hover:text-red-400 hover:border-red-400 transition-colors flex items-center justify-center"
                    aria-label={`Remove image ${index + 1}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          <div className="flex gap-2 items-center">
            <input type="file" multiple accept="image/*" onChange={e => handleMediaUpload('image', e.target.files)} className="text-xs text-white/60" />
            <button type="button" onClick={() => setForm(prev => ({ ...prev, imageUrl: '', imagePublicId: '' }))} className="text-xs uppercase tracking-widest text-white/50 hover:text-white/80">Clear</button>
          </div>
          {uploadingImage && <span className="text-xs text-primary">Uploading image...</span>}
        </FieldRow>
        <FieldRow label="Video URL">
          <input className={inputCls} value={form.videoUrl || ''}
            onChange={e => setForm(prev => ({ ...prev, videoUrl: e.target.value, videoPublicId: '' } as Omit<Jewelry, 'id'>))} placeholder="https://..." />
          {splitMediaUrls(form.videoUrl).length > 0 ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              {splitMediaUrls(form.videoUrl).map((url, index) => (
                <div key={`${url}-${index}`} className="relative group">
                  <video
                    src={resolveMediaUrl(url)}
                    controls
                    className="h-24 w-full rounded object-cover border border-[#c9a84c]/30 bg-black"
                  />
                  <button
                    type="button"
                    onClick={() => removeMediaAt('video', index)}
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 border border-white/30 text-white/80 hover:text-red-400 hover:border-red-400 transition-colors flex items-center justify-center"
                    aria-label={`Remove video ${index + 1}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          <div className="flex gap-2 items-center">
            <input type="file" multiple accept="video/*" onChange={e => handleMediaUpload('video', e.target.files)} className="text-xs text-white/60" />
            <button type="button" onClick={() => setForm(prev => ({ ...prev, videoUrl: '', videoPublicId: '' }))} className="text-xs uppercase tracking-widest text-white/50 hover:text-white/80">Clear</button>
          </div>
          {uploadingVideo && <span className="text-xs text-primary">Uploading video...</span>}
        </FieldRow>
      </div>
      <FieldRow label="Description">
        <textarea className={`${inputCls} resize-none`} rows={3} value={form.description}
          onChange={e => set('description', e.target.value)} placeholder="Brief description..." />
      </FieldRow>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="px-6 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest hover:bg-[#e8c96b] transition-colors">
          {initial ? 'Update Jewelry' : 'Add Jewelry'}
        </button>
        <button type="button" onClick={onCancel} className="px-6 py-2 border border-white/20 text-white/70 text-xs uppercase tracking-widest hover:border-white/50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}

function DiamondSection({ type }: { type: 'natural' | 'lab-grown' }) {
  const { toast } = useToast();
  const [all, setAll] = useState(() => getDiamonds().filter(d => d.type === type));
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Diamond | undefined>();

  const reload = () => setAll(getDiamonds().filter(d => d.type === type));
  const q = query.trim().toLowerCase();
  const filtered = q
    ? all.filter((d) => [
      d.name,
      d.shape,
      d.certificateNumber,
      d.color,
      d.clarity,
      d.cut,
      d.price,
    ].some((value) => (value || "").toLowerCase().includes(q)))
    : all;

  const handleSave = async (d: Diamond) => {
    const diamonds = getDiamonds();
    const idx = diamonds.findIndex(x => x.id === d.id);
    if (idx >= 0) diamonds[idx] = d; else diamonds.push(d);

    try {
      await saveDiamondsStrict(diamonds);
      reload();
      setShowForm(false);
      setEditing(undefined);
      toast({ title: editing ? 'Diamond Updated' : 'Diamond Added', description: 'Changes saved successfully.' });
    } catch {
      await refreshAdminData().catch(() => undefined);
      reload();
      toast({ title: 'Save failed', description: 'Could not persist changes to server.', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this diamond? This cannot be undone.')) return;

    try {
      await saveDiamondsStrict(getDiamonds().filter(d => d.id !== id));
      reload();
      toast({ title: 'Deleted', description: 'Diamond removed from inventory.' });
    } catch {
      await refreshAdminData().catch(() => undefined);
      reload();
      toast({ title: 'Delete failed', description: 'Could not persist delete to server.', variant: 'destructive' });
    }
  };

  const statusColor = (s: string) =>
    s === 'Available' ? 'text-green-400' : s === 'Sold' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-serif text-2xl text-white">
            {type === 'natural' ? 'Natural Diamonds' : 'Lab-Grown Diamonds'}
          </h2>
          <p className="text-white/40 text-xs mt-1">{filtered.length} of {all.length} stone{all.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => { setEditing(undefined); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest hover:bg-[#e8c96b] transition-colors"
          data-testid="btn-add-diamond"
        >
          <Plus size={14} /> Add Diamond
        </button>
      </div>

      <div className="mb-4">
        <div className="relative max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${type === 'natural' ? 'natural' : 'lab-grown'} diamonds...`}
            className={`${inputCls} pl-9`}
          />
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-[#111] border border-[#c9a84c]/30 p-6 mb-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-white font-serif text-lg">{editing ? 'Edit Diamond' : 'Add New Diamond'}</h3>
                <button onClick={() => { setShowForm(false); setEditing(undefined); }}
                  className="text-white/40 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>
              <DiamondForm
                initial={editing}
                type={type}
                onSave={handleSave}
                onCancel={() => { setShowForm(false); setEditing(undefined); }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-widest">
              <th className="text-left py-3 px-4 font-normal">Stone</th>
              <th className="text-left py-3 px-4 font-normal hidden md:table-cell">Specs</th>
              <th className="text-left py-3 px-4 font-normal hidden lg:table-cell">Polish / Sym / Fluor</th>
              <th className="text-left py-3 px-4 font-normal">Cert</th>
              <th className="text-left py-3 px-4 font-normal">Status</th>
              <th className="text-right py-3 px-4 font-normal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="py-4 px-4">
                  <div className="text-white font-medium">{d.name || `${d.carat}ct ${d.shape}`}</div>
                  {d.price && <div className="text-[#c9a84c] text-xs">{d.price}</div>}
                  {d.tag && (
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs border border-[#c9a84c]/40 text-[#c9a84c]">
                      {d.tag}
                    </span>
                  )}
                </td>
                <td className="py-4 px-4 text-white/50 text-xs hidden md:table-cell">
                  {d.carat}ct &bull; {d.color} &bull; {d.clarity} &bull; {d.cut}
                </td>
                <td className="py-4 px-4 text-white/50 text-xs hidden lg:table-cell">
                  {d.polish} / {d.symmetry} / {d.fluorescence}
                </td>
                <td className="py-4 px-4">
                  <span className="text-xs font-medium text-[#c9a84c]">{d.certification}</span>
                  <div className="text-white/30 text-xs">#{d.certificateNumber}</div>
                </td>
                <td className="py-4 px-4">
                  <span className={`text-xs font-medium ${statusColor(d.status)}`}>{d.status}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      onClick={() => { setEditing(d); setShowForm(true); }}
                      className="text-white/40 hover:text-[#c9a84c] transition-colors"
                      title="Edit"
                      data-testid={`btn-edit-diamond-${d.id}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => { void handleDelete(d.id); }}
                      className="text-white/40 hover:text-red-400 transition-colors"
                      title="Delete"
                      data-testid={`btn-delete-diamond-${d.id}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-16 text-white/30 text-sm">
                  {all.length === 0
                    ? `No ${type === 'natural' ? 'natural' : 'lab-grown'} diamonds yet. Click "Add Diamond" to get started.`
                    : "No diamonds match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function JewelrySection() {
  const { toast } = useToast();
  const [all, setAll] = useState(getJewelry);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Jewelry | undefined>();

  const reload = () => setAll(getJewelry());
  const q = query.trim().toLowerCase();
  const filtered = q
    ? all.filter((j) => [
      j.name,
      j.category,
      j.diamondType,
      j.goldType,
      j.description,
      j.size,
    ].some((value) => (value || "").toLowerCase().includes(q)))
    : all;

  const handleSave = async (j: Jewelry) => {
    const items = getJewelry();
    const idx = items.findIndex(x => x.id === j.id);
    if (idx >= 0) items[idx] = j; else items.push(j);

    try {
      await saveJewelryStrict(items);
      reload();
      setShowForm(false);
      setEditing(undefined);
      toast({ title: editing ? 'Jewelry Updated' : 'Jewelry Added', description: 'Changes saved successfully.' });
    } catch {
      await refreshAdminData().catch(() => undefined);
      reload();
      toast({ title: 'Save failed', description: 'Could not persist changes to server.', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this jewelry item?')) return;

    try {
      await saveJewelryStrict(getJewelry().filter(j => j.id !== id));
      reload();
      toast({ title: 'Deleted', description: 'Jewelry item removed from inventory.' });
    } catch {
      await refreshAdminData().catch(() => undefined);
      reload();
      toast({ title: 'Delete failed', description: 'Could not persist delete to server.', variant: 'destructive' });
    }
  };

  const statusColor = (s: string) =>
    s === 'Available' ? 'text-green-400' : s === 'Sold' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-serif text-2xl text-white">Jewelry</h2>
          <p className="text-white/40 text-xs mt-1">{filtered.length} of {all.length} item{all.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => { setEditing(undefined); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest hover:bg-[#e8c96b] transition-colors"
          data-testid="btn-add-jewelry"
        >
          <Plus size={14} /> Add Jewelry
        </button>
      </div>

      <div className="mb-4">
        <div className="relative max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jewelry products..."
            className={`${inputCls} pl-9`}
          />
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-[#111] border border-[#c9a84c]/30 p-6 mb-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-white font-serif text-lg">{editing ? 'Edit Jewelry' : 'Add New Jewelry'}</h3>
                <button onClick={() => { setShowForm(false); setEditing(undefined); }}
                  className="text-white/40 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>
              <JewelryForm
                initial={editing}
                onSave={handleSave}
                onCancel={() => { setShowForm(false); setEditing(undefined); }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-widest">
              <th className="text-left py-3 px-4 font-normal">Item</th>
              <th className="text-left py-3 px-4 font-normal hidden md:table-cell">Category</th>
              <th className="text-left py-3 px-4 font-normal hidden md:table-cell">Diamond</th>
              <th className="text-left py-3 px-4 font-normal hidden lg:table-cell">Gold</th>
              <th className="text-left py-3 px-4 font-normal hidden lg:table-cell">Size</th>
              <th className="text-left py-3 px-4 font-normal">Status</th>
              <th className="text-right py-3 px-4 font-normal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(j => (
              <tr key={j.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="py-4 px-4">
                  <div className="text-white font-medium">{j.name}</div>
                  <div className="text-white/40 text-xs mt-0.5 line-clamp-1 max-w-xs">{j.description}</div>
                </td>
                <td className="py-4 px-4 text-white/60 text-xs hidden md:table-cell uppercase tracking-wide">{j.category}</td>
                <td className="py-4 px-4 hidden md:table-cell">
                  <span className="text-xs text-[#c9a84c] capitalize">{j.diamondType}</span>
                </td>
                <td className="py-4 px-4 text-white/50 text-xs hidden lg:table-cell">{j.goldType} Gold</td>
                <td className="py-4 px-4 text-white/50 text-xs hidden lg:table-cell">{j.size || '—'}</td>
                <td className="py-4 px-4">
                  <span className={`text-xs font-medium ${statusColor(j.status)}`}>{j.status}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      onClick={() => { setEditing(j); setShowForm(true); }}
                      className="text-white/40 hover:text-[#c9a84c] transition-colors"
                      title="Edit"
                      data-testid={`btn-edit-jewelry-${j.id}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => { void handleDelete(j.id); }}
                      className="text-white/40 hover:text-red-400 transition-colors"
                      title="Delete"
                      data-testid={`btn-delete-jewelry-${j.id}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-16 text-white/30 text-sm">
                  {all.length === 0
                    ? 'No jewelry items yet. Click "Add Jewelry" to get started.'
                    : 'No jewelry items match your search.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InquiriesSection() {
  const { toast } = useToast();
  const [inquiries, setInquiries] = useState(getInquiries);
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (!confirm('Delete this inquiry?')) return;
    const updated = getInquiries().filter(i => i.id !== id);
    saveInquiries(updated);
    setInquiries(updated);
    toast({ title: 'Inquiry Deleted' });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-2xl text-white">Customer Inquiries</h2>
        <p className="text-white/40 text-xs mt-1">{inquiries.length} inquiry{inquiries.length !== 1 ? 's' : ''} received</p>
      </div>

      <div className="space-y-3">
        {inquiries.map(i => (
          <div key={i.id} className="bg-[#111] border border-white/10 hover:border-[#c9a84c]/30 transition-colors">
            <div
              className="flex items-center justify-between p-5 cursor-pointer"
              onClick={() => setExpanded(expanded === i.id ? null : i.id)}
            >
              <div className="flex items-center gap-5">
                <div>
                  <div className="text-white font-medium text-sm">{i.name}</div>
                  <div className="text-white/40 text-xs mt-0.5">{i.email} &bull; {i.country}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-white/30 text-xs hidden md:block">
                  {new Date(i.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <button
                  onClick={e => { e.stopPropagation(); handleDelete(i.id); }}
                  className="text-white/30 hover:text-red-400 transition-colors"
                  title="Delete"
                  data-testid={`btn-delete-inquiry-${i.id}`}
                >
                  <Trash2 size={15} />
                </button>
                <ChevronRight size={15} className={`text-white/30 transition-transform ${expanded === i.id ? 'rotate-90' : ''}`} />
              </div>
            </div>
            <AnimatePresence>
              {expanded === i.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-2 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-white/40 text-xs uppercase tracking-widest mb-1">WhatsApp</div>
                      <a href={`https://wa.me/${i.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"
                        className="text-[#c9a84c] hover:underline">{i.whatsapp}</a>
                    </div>
                    <div>
                      <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Country</div>
                      <span className="text-white/80">{i.country}</span>
                    </div>
                    <div className="md:col-span-2">
                      <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Message</div>
                      <p className="text-white/70 leading-relaxed">{i.message}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        {inquiries.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 text-white/30 text-sm">
            No inquiries received yet. They will appear here when customers submit the inquiry form.
          </div>
        )}
      </div>
    </div>
  );
}

function ContentSection() {
  const { toast } = useToast();
  const [content, setContent] = useState<SiteContent>(getSiteContent);

  const set = (k: keyof SiteContent, v: string) =>
    setContent(prev => ({ ...prev, [k]: v }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveSiteContent(content);
    toast({ title: 'Content Saved', description: 'Website content updated successfully.' });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-2xl text-white">Site Content</h2>
        <p className="text-white/40 text-xs mt-1">Edit homepage text, about us, and contact information</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="bg-[#111] border border-white/10 p-6">
          <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-5">Homepage Hero</h3>
          <div className="space-y-4">
            <FieldRow label="Hero Title">
              <input className={inputCls} value={content.heroTitle}
                onChange={e => set('heroTitle', e.target.value)} />
            </FieldRow>
            <FieldRow label="Hero Tagline">
              <textarea className={`${inputCls} resize-none`} rows={2} value={content.heroTagline}
                onChange={e => set('heroTagline', e.target.value)} />
            </FieldRow>
          </div>
        </div>

        <div className="bg-[#111] border border-white/10 p-6">
          <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-5">About Us</h3>
          <FieldRow label="About Us Text">
            <textarea className={`${inputCls} resize-none`} rows={6} value={content.aboutText}
              onChange={e => set('aboutText', e.target.value)} />
          </FieldRow>
        </div>

        <div className="bg-[#111] border border-white/10 p-6">
          <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-5">Contact Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldRow label="Email">
              <input type="email" className={inputCls} value={content.contactEmail}
                onChange={e => set('contactEmail', e.target.value)} />
            </FieldRow>
            <FieldRow label="Phone">
              <input className={inputCls} value={content.contactPhone}
                onChange={e => set('contactPhone', e.target.value)} />
            </FieldRow>
            <FieldRow label="WhatsApp Number (digits only)">
              <input className={inputCls} value={content.contactWhatsApp}
                onChange={e => set('contactWhatsApp', e.target.value)} placeholder="919999999999" />
            </FieldRow>
            <FieldRow label="Address">
              <input className={inputCls} value={content.contactAddress}
                onChange={e => set('contactAddress', e.target.value)} />
            </FieldRow>
          </div>
        </div>

        <button type="submit"
          className="px-8 py-3 bg-[#c9a84c] text-black text-xs uppercase tracking-widest hover:bg-[#e8c96b] transition-colors">
          Save All Changes
        </button>
      </form>
    </div>
  );
}

function Dashboard() {
  const diamonds = getDiamonds();
  const jewelry = getJewelry();
  const inquiries = getInquiries();

  const naturalCount = diamonds.filter(d => d.type === 'natural').length;
  const labCount = diamonds.filter(d => d.type === 'lab-grown').length;
  const availableDiamonds = diamonds.filter(d => d.status === 'Available').length;
  const soldDiamonds = diamonds.filter(d => d.status === 'Sold').length;
  const holdDiamonds = diamonds.filter(d => d.status === 'Hold').length;
  const recent = inquiries.slice(0, 8);
  
  const totalInventoryValue = diamonds.reduce((sum, d) => {
    const price = parseInt(d.price?.replace(/[$,]/g, '') || '0');
    return sum + price;
  }, 0);

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-serif text-3xl text-white">Dashboard</h2>
        <p className="text-white/40 text-sm mt-2">Real-time inventory and business metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatCard label="Natural Diamonds" value={naturalCount} />
        <StatCard label="Lab-Grown" value={labCount} />
        <StatCard label="Jewelry" value={jewelry.length} />
        <StatCard label="Inquiries" value={inquiries.length} />
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
        <StatCard label="Available" value={availableDiamonds} sub="in stock" />
        <StatCard label="Sold" value={soldDiamonds} sub="completed" />
        <StatCard label="On Hold" value={holdDiamonds} sub="pending" />
        <StatCard label="Est. Value" value={`$${(totalInventoryValue/1000).toFixed(1)}K`} sub="inventory" />
      </div>

      {/* Active Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111] border border-white/10 p-6">
          <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
            <MessageSquare size={14} /> Recent Customer Inquiries
          </h3>
          {recent.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-12">No inquiries yet. They'll appear here.</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recent.map(i => (
                <motion.div 
                  key={i.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between py-3 px-3 bg-white/[0.02] hover:bg-white/[0.05] rounded transition-colors border border-white/5"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-medium text-sm truncate">{i.name}</div>
                    <div className="text-white/40 text-xs truncate">{i.email}</div>
                  </div>
                  <span className="text-white/30 text-xs whitespace-nowrap ml-2">
                    {new Date(i.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-[#111] border border-white/10 p-6">
            <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-4">Diamond Distribution</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-white text-sm">Natural</span>
                  <span className="text-[#c9a84c] text-sm font-medium">{naturalCount}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#c9a84c] rounded-full" style={{width: `${(naturalCount/(naturalCount+labCount))*100 || 0}%`}} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-white text-sm">Lab-Grown</span>
                  <span className="text-[#c9a84c] text-sm font-medium">{labCount}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#c9a84c]/60 rounded-full" style={{width: `${(labCount/(naturalCount+labCount))*100 || 0}%`}} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111] border border-white/10 p-6">
            <h3 className="text-[#c9a84c] text-xs uppercase tracking-widest mb-4">Status Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-green-400 text-sm">Available</span>
                <span className="text-white font-medium">{availableDiamonds}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-400 text-sm">Sold</span>
                <span className="text-white font-medium">{soldDiamonds}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-400 text-sm">On Hold</span>
                <span className="text-white font-medium">{holdDiamonds}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [section, setSection] = useState<Section>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (sessionStorage.getItem("luxe_admin_auth") === "true") {
      (async () => {
        try {
          await refreshAdminData();
          setIsAuthenticated(true);
        } catch {
          setIsAuthenticated(false);
          sessionStorage.removeItem("luxe_admin_auth");
        }
      })();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminLogin(username, password);
      sessionStorage.setItem("luxe_admin_auth", "true");
      setIsAuthenticated(true);
      toast({ title: "Welcome back", description: "Logged in to admin panel." });
    } catch {
      toast({ title: "Access Denied", description: "Incorrect credentials.", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    adminLogout();
    sessionStorage.removeItem("luxe_admin_auth");
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
    toast({ title: "Logged Out", description: "See you next time!" });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050400] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-[#c9a84c]/30 bg-[#0d0b00] p-10 w-full max-w-sm"
        >
          <div className="text-center mb-10">
            <div className="font-serif text-[#c9a84c] text-2xl tracking-widest mb-1">LUXEBYSUPERIOR</div>
            <div className="text-white/30 text-xs uppercase tracking-widest mt-2">Admin Portal</div>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-white/40 text-xs uppercase tracking-widest">Username</label>
              <input
                type="text"
                autoComplete="username"
                required
                className={inputCls}
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="admin"
                data-testid="input-admin-username"
              />
            </div>
            <div className="space-y-1">
              <label className="text-white/40 text-xs uppercase tracking-widest">Password</label>
              <input
                type="password"
                autoComplete="current-password"
                required
                className={inputCls}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                data-testid="input-admin-password"
              />
            </div>
            <button
              type="submit"
              className="w-full mt-2 bg-[#c9a84c] text-black py-3 uppercase tracking-widest text-xs hover:bg-[#e8c96b] transition-colors"
              data-testid="btn-admin-login"
            >
              Login
            </button>
          </form>
          <p className="text-white/20 text-xs text-center mt-8">
            Credentials are managed from backend environment variables.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080700] lg:overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-30
        h-screen w-64 bg-[#0d0b00] border-r border-[#c9a84c]/15 flex flex-col justify-between flex-shrink-0
        transform transition-transform duration-300
        overflow-hidden
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-5 border-b border-[#c9a84c]/15 flex items-start justify-between gap-4">
          <div>
            <div className="font-serif text-[#c9a84c] text-lg tracking-widest">LUXEBYSUPERIOR</div>
            <div className="text-white/30 text-xs mt-1">Admin Dashboard</div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/40 hover:text-white transition-colors"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 py-3">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-all text-left
                ${section === item.id
                  ? 'text-[#c9a84c] bg-[#c9a84c]/10 border-r-2 border-[#c9a84c]'
                  : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              data-testid={`nav-${item.id}`}
            >
              <span className={section === item.id ? 'text-[#c9a84c]' : 'text-white/30'}>{item.icon}</span>
              <span className="text-xs uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#c9a84c]/15 mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-white/40 hover:text-red-400 transition-colors text-xs uppercase tracking-widest"
            data-testid="btn-logout"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col min-w-0 lg:pl-64 lg:overflow-hidden">
        <header className="bg-[#0d0b00] border-b border-[#c9a84c]/15 px-6 py-4 flex items-center justify-between lg:justify-end">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-white/60 hover:text-white transition-colors"
          >
            <Menu size={22} />
          </button>
          <div className="text-white/30 text-xs uppercase tracking-widest">
            {NAV_ITEMS.find(n => n.id === section)?.label}
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-auto min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {section === 'dashboard' && <Dashboard />}
              {section === 'natural' && <DiamondSection type="natural" />}
              {section === 'lab' && <DiamondSection type="lab-grown" />}
              {section === 'jewelry' && <JewelrySection />}
              {section === 'inquiries' && <InquiriesSection />}
              {section === 'content' && <ContentSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
