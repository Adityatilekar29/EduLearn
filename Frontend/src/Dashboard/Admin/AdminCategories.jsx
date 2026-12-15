import React, { useEffect, useState } from 'react';
import { PlusCircle, XCircle, Pencil, Trash2 } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import toast from 'react-hot-toast';
import { IMG_URL } from '../../Helper/url_helper';

export default function AdminCategories() {
  const [showForm, setShowForm] = useState(false);
  const { http, https } = AuthUser();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const [category, setCategory] = useState([]);

  const getCategory = async () => {
    try {
      const res = await http.get('/category/get');
      setCategory(res.data.categories);
    } catch (error) {
      toast.error('Categories load not yet');
    }
  };

  useEffect(() => {
    getCategory();
  }, []);

  // Edit आयकॉन दाबल्यावर जुना डेटा फॉर्ममध्ये भरणे
  const handleEditClick = (item) => {
    setEditId(item._id);
    setName(item.name);
    setDescription(item.description || '');
    setImage(null);
    setShowForm(true);
  };

  // फॉर्म उघडणे/बंद करणे व रीसेट करणे
  const handleToggleForm = () => {
    if (showForm) {
      setEditId(null);
      setName('');
      setDescription('');
      setImage(null);
    }
    setShowForm(!showForm);
  };

  // Create किंवा Update दोन्ही हाताळणारे फंक्शन
  const handleSubmitCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Category name required');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);

      if (image) {
        formData.append('image', image);
      }

      if (editId) {
        formData.append('_id', editId);
        await https.put('/category/update', formData);
        toast.success('Updated successfully!');
      } else {
        await https.post('/category/create', formData);
        toast.success('Created successfully!');
      }

      setEditId(null);
      setName('');
      setDescription('');
      setImage(null);
      setShowForm(false);

      // नवीन/अपडेट झालेली category दिसण्यासाठी list पुन्हा आणणे
      getCategory();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Error');
    }
  };

  // Category Delete करणे
  const deleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      await http.delete(`/category/delete/${id}`);
      toast.success('Category deleted!');
      getCategory();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Course Categories
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage subject categories, tracks, and domain classifications
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleForm}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          {showForm ? <XCircle className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
          <span>{showForm ? 'Close' : 'Add New Category'}</span>
        </button>
      </div>

      {/* Add / Update Form */}
      {showForm && (
        <form
          onSubmit={handleSubmitCategory}
          className="bg-white border border-slate-200 rounded-2xl p-5 grid gap-3 sm:grid-cols-2"
        >
          <div className="sm:col-span-2 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">
              {editId ? 'Update Category' : 'Add New Category'}
            </h2>
            {editId && (
              <span className="text-[11px] text-slate-500">
                Leave image empty to keep existing image
              </span>
            )}
          </div>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm sm:col-span-2"
          />
          <button
            type="submit"
            className="sm:col-span-2 px-4 py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors"
          >
            {editId ? 'Update' : 'Create'}
          </button>
        </form>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {category.map((item, index) => (
          <div
            key={item._id || index}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            {/* Image: Cloudinary आणि Local दोन्ही सपोर्ट */}
            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-blue-50">
              {item.image ? (
                <img
                  src={
                    item.image.startsWith('http')
                      ? item.image
                      : `${IMG_URL}/${item.image}`
                  }
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentNode.classList.add('flex', 'items-center', 'justify-center');
                    e.target.parentNode.innerHTML = '<span style="font-size:32px">📁</span>';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-3xl">📁</span>
                </div>
              )}
            </div>

            {/* Text & Action Buttons */}
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 truncate">
                  {item.name}
                </h3>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditClick(item)}
                    title="Edit"
                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(item._id)}
                    title="Delete"
                    className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-500 line-clamp-3">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}