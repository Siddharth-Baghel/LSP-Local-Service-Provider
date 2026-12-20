import { useState } from 'react';
import { Plus, Pencil, Trash2, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useToast } from '../../hooks/useToast';
import { CATEGORIES } from '../../data/categories';
import { formatCurrency } from '../../utils/formatters';
import { Modal } from '../../components/common/Modal';
import { FormField, inputClassName } from '../../components/common/FormField';
import { EmptyState } from '../../components/common/EmptyState';

export function ProServicesPage() {
  const { currentUser } = useAuth();
  const { getProfessionalById, addService, updateService, deleteService } = useMarketplace();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);
  const services = pro?.services || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: pro?.category || 'creative',
    price: '',
    unit: 'project',
    duration: '',
    description: '',
  });

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', category: pro?.category || 'creative', price: '', unit: 'project', duration: '', description: '' });
    setModalOpen(true);
  };

  const openEdit = (srv) => {
    setEditing(srv);
    setForm({
      name: srv.name,
      category: srv.category || pro?.category || 'creative',
      price: String(srv.price),
      unit: srv.unit || 'project',
      duration: srv.duration || '',
      description: srv.description || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return;
    if (editing) {
      updateService(proId, editing.id, form);
      showToast('Service updated.', 'success');
    } else {
      addService(proId, form);
      showToast('New service added to your profile.', 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    deleteService(proId, id);
    showToast('Service deleted.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Services Offered</h2>
          <p className="text-sm text-[#64748B] mt-0.5">Transparent service packages displayed on your public profile.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((srv) => (
            <div key={srv.id} className="p-5 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-base font-semibold text-[#0F172A]">{srv.name}</h3>
                  <span className="text-base font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                    {formatCurrency(srv.price)}
                    <span className="text-xs font-normal text-[#64748B]">/{srv.unit}</span>
                  </span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">{srv.description}</p>
                {srv.duration && (
                  <p className="text-xs font-medium text-[#475569] mt-2">Timeline: {srv.duration}</p>
                )}
              </div>

              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(srv)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F2F4F7] rounded-lg"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(srv.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Briefcase}
          title="No services listed yet"
          description="Add your first service package with INR pricing so customers know what to expect."
          actionLabel="Add First Service"
          onAction={openAdd}
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Service' : 'Add New Service'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Service Name" required htmlFor="srv-name">
            <input id="srv-name" type="text" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g., Full Brand Identity" className={inputClassName(false)} required />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Price (₹)" required htmlFor="srv-price">
              <input id="srv-price" type="number" min="0" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className={inputClassName(false)} required />
            </FormField>
            <FormField label="Unit" htmlFor="srv-unit">
              <select id="srv-unit" value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))} className={inputClassName(false)}>
                <option value="project">project</option>
                <option value="hour">hour</option>
                <option value="session">session</option>
                <option value="visit">visit</option>
                <option value="day">day</option>
                <option value="month">month</option>
              </select>
            </FormField>
            <FormField label="Timeline" htmlFor="srv-dur">
              <input id="srv-dur" type="text" value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} placeholder="e.g., 1 week" className={inputClassName(false)} />
            </FormField>
          </div>
          <FormField label="Category" htmlFor="srv-cat">
            <select id="srv-cat" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className={inputClassName(false)}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </FormField>
          <FormField label="Description" htmlFor="srv-desc">
            <textarea id="srv-desc" rows={3} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="What is included in this service?" className={inputClassName(false)} />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm text-[#475569] hover:bg-[#F2F4F7] rounded-lg">Cancel</button>
            <button type="submit" className="px-5 py-2 text-sm font-semibold text-white bg-[#1A2250] rounded-lg">
              {editing ? 'Update Service' : 'Save Service'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
