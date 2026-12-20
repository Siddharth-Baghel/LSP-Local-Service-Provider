import { useState } from 'react';
import { Upload, Plus, X, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { CATEGORIES } from '../../data/categories';
import { AREA_NAMES } from '../../data/locations';
import { ProAvatar } from '../../components/common/ProAvatar';
import { FormField, inputClassName } from '../../components/common/FormField';

export function ProProfilePage() {
  const { currentUser, updateCurrentUser } = useAuth();
  const { getProfessionalById, updateProfessional, addPortfolioItem, removePortfolioItem } = useMarketplace();
  const { t, localizeCategory, language } = useLanguage();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);

  const [form, setForm] = useState({
    name: pro?.name || currentUser?.name || '',
    title: pro?.title || '',
    category: pro?.category || 'creative',
    experience: pro?.experience || 1,
    startingPrice: pro?.startingPrice || 1000,
    priceUnit: pro?.priceUnit || 'project',
    area: pro?.area || 'Arera Colony',
    shortBio: pro?.shortBio || '',
    bio: pro?.bio || '',
    skills: pro?.skills || [],
    certifications: pro?.certifications || [],
    serviceAreas: pro?.serviceAreas || [],
    avatar: pro?.avatar || '',
    coverImage: pro?.coverImage || '',
  });

  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState('');
  const [portfolioForm, setPortfolioForm] = useState({ title: '', type: 'Project', caption: '', image: '' });

  const handleImageFile = (file, field, onCustom) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(
        language === 'hi' ? 'कृपया मान्य इमेज फ़ाइल चुनें।' : 'Please select a valid image file.',
        'error'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (onCustom) onCustom(String(reader.result));
      else setForm((prev) => ({ ...prev, [field]: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const toggleServiceArea = (areaName) => {
    setForm((prev) => ({
      ...prev,
      serviceAreas: prev.serviceAreas.includes(areaName)
        ? prev.serviceAreas.filter((a) => a !== areaName)
        : [...prev.serviceAreas, areaName],
    }));
  };

  const addSkill = () => {
    const val = newSkill.trim();
    if (!val || form.skills.includes(val)) return;
    setForm((prev) => ({ ...prev, skills: [...prev.skills, val] }));
    setNewSkill('');
  };

  const addCert = () => {
    const val = newCert.trim();
    if (!val || form.certifications.includes(val)) return;
    setForm((prev) => ({ ...prev, certifications: [...prev.certifications, val] }));
    setNewCert('');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfessional(proId, {
      ...form,
      experience: Number(form.experience) || 1,
      startingPrice: Number(form.startingPrice) || 0,
    });
    updateCurrentUser({ name: form.name, title: form.title });
    showToast(
      language === 'hi'
        ? 'प्रोफ़ाइल अपडेट हो गई और निर्देशिका में लाइव है।'
        : 'Professional profile updated and live in directory.',
      'success'
    );
  };

  const handleAddPortfolio = (e) => {
    e.preventDefault();
    if (!portfolioForm.title.trim()) return;
    addPortfolioItem(proId, {
      title: portfolioForm.title.trim(),
      type: portfolioForm.type.trim() || 'Sample',
      caption: portfolioForm.caption.trim(),
      image: portfolioForm.image,
      accent: '#1A2250',
    });
    setPortfolioForm({ title: '', type: 'Project', caption: '', image: '' });
    showToast(
      language === 'hi' ? 'पोर्टफोलियो नमूना जोड़ा गया।' : 'Portfolio sample added.',
      'success'
    );
  };

  return (
    <div className="space-y-7 max-w-4xl">
      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Photos */}
        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {language === 'hi' ? 'फ़ोटो और विज़ुअल पहचान' : 'Photos & Visual Presence'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5 flex items-center gap-4">
              <ProAvatar name={form.name} src={form.avatar} tone={pro?.avatarTone} size="xl" className="w-20 h-20" />
              <div>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-lg cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  {language === 'hi' ? 'फ़ोटो अपलोड करें' : 'Upload Photo'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageFile(e.target.files?.[0], 'avatar')}
                  />
                </label>
                <p className="text-[11px] text-[#64748B] mt-1.5">
                  {language === 'hi' ? 'ब्राउज़र में स्थानीय रूप से सेव' : 'JPG/PNG stored locally'}
                </p>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2">
              <div className={`h-24 rounded-xl overflow-hidden bg-gradient-to-r ${pro?.coverTone || 'from-[#1A2250] to-[#334155]'} flex items-center justify-center relative`}>
                {form.coverImage && <img src={form.coverImage} alt="Cover preview" className="w-full h-full object-cover" />}
                <label className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-white/95 hover:bg-white rounded-lg cursor-pointer shadow-sm">
                  <Upload className="w-3.5 h-3.5" />
                  {language === 'hi' ? 'कवर इमेज' : 'Cover Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageFile(e.target.files?.[0], 'coverImage')}
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Core Identity */}
        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {language === 'hi' ? 'मूल जानकारी' : 'Basic Information'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label={t('auth.fullName')} required htmlFor="pp-name">
              <input id="pp-name" type="text" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className={inputClassName(false)} />
            </FormField>
            <FormField label={t('auth.proTitle')} required htmlFor="pp-title">
              <input id="pp-title" type="text" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} className={inputClassName(false)} />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label={t('auth.category')} htmlFor="pp-cat">
              <select id="pp-cat" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className={inputClassName(false)}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{localizeCategory(c).name}</option>
                ))}
              </select>
            </FormField>
            <FormField label={t('auth.expYears')} htmlFor="pp-exp">
              <input id="pp-exp" type="number" min="0" value={form.experience} onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))} className={inputClassName(false)} />
            </FormField>
            <FormField label={language === 'hi' ? 'प्रारंभिक दर (₹)' : 'Starting Price (₹)'} htmlFor="pp-price">
              <input id="pp-price" type="number" min="0" value={form.startingPrice} onChange={(e) => setForm((p) => ({ ...p, startingPrice: e.target.value }))} className={inputClassName(false)} />
            </FormField>
          </div>

          <FormField
            label={
              language === 'hi'
                ? 'संक्षिप्त परिचय (खोज कार्ड पर दिखाया जाएगा)'
                : 'Short Introduction (shown on search cards)'
            }
            htmlFor="pp-short"
          >
            <input id="pp-short" type="text" value={form.shortBio} onChange={(e) => setForm((p) => ({ ...p, shortBio: e.target.value }))} className={inputClassName(false)} />
          </FormField>

          <FormField label={language === 'hi' ? 'विस्तृत पेशेवर परिचय' : 'Full Professional Biography'} htmlFor="pp-bio">
            <textarea id="pp-bio" rows={4} value={form.bio} onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))} className={inputClassName(false)} />
          </FormField>
        </section>

        {/* Skills, Certifications & Areas */}
        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
          <div className="space-y-2.5">
            <label className="text-sm font-semibold text-[#0F172A]">{t('profile.skills')}</label>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F3F4FA] text-[#1A2250] rounded-lg text-xs font-medium">
                  {skill}
                  <button type="button" onClick={() => setForm((p) => ({ ...p, skills: p.skills.filter((s) => s !== skill) }))} aria-label={`Remove ${skill}`}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder={language === 'hi' ? 'कौशल जोड़ें (जैसे: Figma, Wiring)' : 'Add a skill (e.g., Figma, Wiring)'}
                className={inputClassName(false)}
              />
              <button type="button" onClick={addSkill} className="px-3.5 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] rounded-lg shrink-0">
                {t('common.add')}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9] space-y-2.5">
            <label className="text-sm font-semibold text-[#0F172A]">{t('profile.certs')}</label>
            <ul className="space-y-1.5">
              {form.certifications.map((cert) => (
                <li key={cert} className="flex items-center justify-between gap-2 text-xs text-[#334155] bg-[#F8F9FB] px-3 py-2 rounded-lg">
                  <span>{cert}</span>
                  <button type="button" onClick={() => setForm((p) => ({ ...p, certifications: p.certifications.filter((c) => c !== cert) }))} className="text-[#94A3B8] hover:text-[#991B1B]">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                value={newCert}
                onChange={(e) => setNewCert(e.target.value)}
                placeholder={language === 'hi' ? 'प्रमाणपत्र या डिग्री जोड़ें' : 'Add credential or degree'}
                className={inputClassName(false)}
              />
              <button type="button" onClick={addCert} className="px-3.5 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] rounded-lg shrink-0">
                {t('common.add')}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9] space-y-2.5">
            <label className="text-sm font-semibold text-[#0F172A]">
              {language === 'hi' ? 'भोपाल में सेवा क्षेत्र' : 'Service Areas in Bhopal'}
            </label>
            <div className="flex flex-wrap gap-2">
              {AREA_NAMES.map((areaName) => {
                const active = form.serviceAreas.includes(areaName);
                return (
                  <button
                    key={areaName}
                    type="button"
                    onClick={() => toggleServiceArea(areaName)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      active ? 'bg-[#1A2250] text-white border-[#1A2250]' : 'bg-white text-[#475569] border-[#D0D5DD]'
                    }`}
                  >
                    {areaName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors">
              {t('common.saveChanges')}
            </button>
          </div>
        </section>
      </form>

      {/* Portfolio Gallery Manager */}
      <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
        <h2 className="text-base font-semibold text-[#0F172A]">{t('profile.portfolioTitle')}</h2>

        <form onSubmit={handleAddPortfolio} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#F8F9FB] border border-[#E4E7EC] rounded-xl">
          <input
            type="text"
            value={portfolioForm.title}
            onChange={(e) => setPortfolioForm((p) => ({ ...p, title: e.target.value }))}
            placeholder={language === 'hi' ? 'नमूना शीर्षक (जैसे: स्टूडियो वेबसाइट)' : 'Sample title (e.g., Studio Website)'}
            className={inputClassName(false)}
          />
          <input
            type="text"
            value={portfolioForm.type}
            onChange={(e) => setPortfolioForm((p) => ({ ...p, type: e.target.value }))}
            placeholder={language === 'hi' ? 'प्रकार (जैसे: ब्रांड डिज़ाइन)' : 'Type (e.g., Brand Design)'}
            className={inputClassName(false)}
          />
          <input
            type="text"
            value={portfolioForm.caption}
            onChange={(e) => setPortfolioForm((p) => ({ ...p, caption: e.target.value }))}
            placeholder={language === 'hi' ? 'परिणाम का संक्षिप्त विवरण' : 'Brief description of outcome'}
            className={`${inputClassName(false)} sm:col-span-2`}
          />
          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#334155] bg-white border border-[#D0D5DD] rounded-lg cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {portfolioForm.image
                ? language === 'hi'
                  ? 'इमेज संलग्न'
                  : 'Image attached'
                : language === 'hi'
                ? 'इमेज जोड़ें (वैकल्पिक)'
                : 'Attach image (optional)'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageFile(e.target.files?.[0], 'image', (dataUrl) =>
                    setPortfolioForm((p) => ({ ...p, image: dataUrl }))
                  )
                }
              />
            </label>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1A2250] rounded-lg">
              <Plus className="w-3.5 h-3.5" />
              {language === 'hi' ? 'नमूना जोड़ें' : 'Add Sample'}
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(pro?.portfolio || []).map((item) => (
            <div key={item.id} className="border border-[#E4E7EC] rounded-xl overflow-hidden bg-white">
              <div className="h-28 w-full relative" style={{ backgroundColor: item.accent || '#1A2250' }}>
                {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover" />}
                <button
                  type="button"
                  onClick={() => {
                    removePortfolioItem(proId, item.id);
                    showToast(
                      language === 'hi' ? 'पोर्टफोलियो नमूना हटाया गया।' : 'Portfolio sample removed.',
                      'info'
                    );
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-white/90 text-[#991B1B] rounded-lg hover:bg-white"
                  aria-label="Remove sample"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-[#0F172A] truncate">{item.title}</p>
                <p className="text-[11px] text-[#64748B]">{item.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
