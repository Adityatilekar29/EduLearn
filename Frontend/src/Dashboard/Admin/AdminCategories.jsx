import React, { useEffect, useState } from 'react';
import { PlusCircle, Code, Palette, Smartphone, BarChart3, Cloud, Database, X, XCircle } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';
import toast from 'react-hot-toast';
import { IMG_URL } from '../../Helper/url_helper';

export default function AdminCategories() {

  const [showForm, setShowForm] = useState(false);
  const { http, https } = AuthUser();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);

  const [category, setCategory] = useState([]);

  const getCategory = async () => {

    try {
      const res = await http.get('/category/get');
      setCategory(res.data.categories)
    } catch (error) {
      toast.error('Categories load not yet');
    }
  }

  useEffect(() => {
    getCategory();
  }, [])

  const createCategory = async (e) => {

    e.preventDefault();

    if (!name) {
      toast.error('Category name required');
      return;
    }

    try {

      // फाईल पाठवायची असेल तर FormData वापरायचा
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);

      // image निवडली असेल तरच जोडायची
      if (image) {
        formData.append('image', image);
      }

      // https = multipart (फाईल) साठी वेगळा axios
      await https.post('/category/create', formData);

      toast.success('create successfully!');

      setName('');
      setDescription('');
      setImage(null);
      setShowForm(false);

      // नवीन category दिसण्यासाठी list पुन्हा आणणे
      getCategory();

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Error');
    }

  }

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
          type="button" onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          {showForm ? <XCircle className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
          <span>{showForm ? 'close' : 'Add New Category'}</span>
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <form
          onSubmit={createCategory}
          className="bg-white border border-slate-200 rounded-2xl p-5 grid gap-3 sm:grid-cols-2"
        >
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
            onChange={(e) => setImage(e.target.files[0])}
            placeholder="select image"
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="sm:col-span-2 px-4 py-2 cursor-pointer bg-blue-600 text-white text-sm font-bold rounded-xl"
          >
            Create
          </button>
        </form>
      )}



      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Category 1 */}
        {category.map((item, index) => (
          <div
            key={item._id || index}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            {/* Image: fixed size, shrink होणार नाही */}
            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-blue-50">
              {item.image ? (
                <img
                  src={IMG_URL + '/' + item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // image सापडली नाही तर broken icon ऐवजी placeholder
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

            {/* Text */}
            <div className="min-w-0 flex-1 space-y-1">
              <h3 className="text-base font-bold text-slate-900 truncate">{item.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-3">{item.description}</p>
            </div>
          </div>))}

      </div>
    </div>
  );
}