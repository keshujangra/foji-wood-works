"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import * as api from '@/lib/api';
import { ImagePlus, Package, MessageSquare, LogOut, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', category: 'traditional' });
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
      supabase.auth.getSession().then(({ data: { session } }: any) => {
      setSession(session);
      if (session) loadData();
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setSession(session);
      if (session) loadData();
    });
    return () => subscription.unsubscribe();
  }, []);

  const loadData = async () => {
    setProducts(await api.getProducts());
    setEnquiries(await api.getEnquiries());
    setGallery(await api.getGallery());
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.loginAdmin(email, password);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = '';
      if (uploadFile) {
        imageUrl = await api.uploadImage(uploadFile, 'product-images');
      }
      await api.addProduct({ ...newProduct, image_url: imageUrl });
      setNewProduct({ name: '', description: '', category: 'traditional' });
      setUploadFile(null);
      loadData();
      alert('Product added successfully!');
    } catch (error: any) {
      alert(error.message);
    }
    setLoading(false);
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setLoading(true);
    try {
      const file = e.target.files[0];
      const imageUrl = await api.uploadImage(file, 'gallery-images');
      await api.addToGallery({ title: file.name, image_url: imageUrl });
      loadData();
      alert('Image added to gallery!');
    } catch (error: any) {
      alert(error.message);
    }
    setLoading(false);
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-darkwood flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-darkwood-light p-8 rounded-xl border border-gold/20 max-w-md w-full space-y-6">
          <h2 className="text-3xl text-gold font-bold text-center">Admin Login</h2>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-darkwood-dark border border-gray-700 rounded p-3 text-white focus:border-gold outline-none" required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-darkwood-dark border border-gray-700 rounded p-3 text-white focus:border-gold outline-none" required />
          <button type="submit" className="w-full bg-gold text-darkwood font-bold py-3 rounded hover:bg-gold-light transition">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-darkwood text-gray-200">
      <nav className="bg-darkwood-dark p-4 border-b border-gold/20 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gold">Foji Wood Works Admin</h1>
        <button onClick={api.logoutAdmin} className="flex items-center text-red-400 hover:text-red-300"><LogOut size={18} className="mr-2"/> Logout</button>
      </nav>

      <div className="max-w-7xl mx-auto p-6 flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 space-y-2">
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center p-3 rounded ${activeTab === 'products' ? 'bg-gold text-darkwood font-bold' : 'hover:bg-darkwood-light'}`}><Package className="mr-3" size={20}/> Products</button>
          <button onClick={() => setActiveTab('gallery')} className={`w-full flex items-center p-3 rounded ${activeTab === 'gallery' ? 'bg-gold text-darkwood font-bold' : 'hover:bg-darkwood-light'}`}><ImagePlus className="mr-3" size={20}/> Gallery</button>
          <button onClick={() => setActiveTab('enquiries')} className={`w-full flex items-center p-3 rounded ${activeTab === 'enquiries' ? 'bg-gold text-darkwood font-bold' : 'hover:bg-darkwood-light'}`}><MessageSquare className="mr-3" size={20}/> Enquiries</button>
        </div>

        <div className="flex-1 bg-darkwood-light rounded-xl border border-gold/10 p-6">
          {activeTab === 'products' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Manage Products</h2>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-darkwood p-4 rounded-lg border border-gold/20">
                <input type="text" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="bg-darkwood-dark border border-gray-700 p-2 rounded text-white" required />
                <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="bg-darkwood-dark border border-gray-700 p-2 rounded text-white">
                  <option value="traditional">Traditional Charpai</option>
                  <option value="designer">Designer Charpai</option>
                  <option value="parts">Parts & Accessories</option>
                </select>
                <textarea placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="bg-darkwood-dark border border-gray-700 p-2 rounded text-white md:col-span-2" rows={2} required />
                <input type="file" accept="image/*" onChange={e => setUploadFile(e.target.files?.[0] || null)} className="text-sm text-gray-400" required />
                <button type="submit" disabled={loading} className="bg-gold text-darkwood font-bold py-2 rounded">{loading ? 'Uploading...' : 'Add Product'}</button>
              </form>
              <div className="space-y-4">
                {products.map(p => (
                  <div key={p.id} className="flex justify-between items-center bg-darkwood p-4 rounded border border-gray-800">
                    <div className="flex items-center gap-4">
                      {p.image_url && <img src={p.image_url} alt={p.name} className="w-16 h-16 object-cover rounded" />}
                      <div><h4 className="font-bold text-gold">{p.name}</h4><p className="text-sm text-gray-400">{p.category}</p></div>
                    </div>
                    <button onClick={async () => { await api.deleteProduct(p.id); loadData(); }} className="text-red-400 hover:text-red-300 p-2"><Trash2 size={20}/></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Manage Gallery</h2>
                <label className="bg-gold text-darkwood font-bold py-2 px-4 rounded cursor-pointer">
                  {loading ? 'Uploading...' : 'Upload Image'}
                  <input type="file" className="hidden" accept="image/*" onChange={handleGalleryUpload} disabled={loading} />
                </label>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.map(img => (
                  <div key={img.id} className="relative group rounded-lg overflow-hidden border border-gold/20">
                    <img src={img.image_url} alt="Gallery" className="w-full h-40 object-cover" />
                    <button onClick={async () => { await api.deleteFromGallery(img.id); loadData(); }} className="absolute top-2 right-2 bg-red-500/80 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition"><Trash2 size={16}/></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Customer Enquiries</h2>
              <div className="space-y-4">
                {enquiries.map(enq => (
                  <div key={enq.id} className="bg-darkwood p-4 rounded-lg border border-gray-800">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-bold text-gold">{enq.name}</h4>
                      <span className="text-gray-400 text-sm">{new Date(enq.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-2"><span className="text-gray-500">Phone:</span> {enq.phone}</p>
                    <p className="text-white italic bg-darkwood-dark p-3 rounded border border-gray-800">"{enq.message}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
