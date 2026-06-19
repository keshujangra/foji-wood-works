import { supabase } from './supabase';

// Admin Authentication
export const loginAdmin = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

export const logoutAdmin = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Upload Images
export const uploadImage = async (
  file: File,
  bucket: 'product-images' | 'gallery-images'
) => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(fileName, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(fileName);

  return data.publicUrl;
};

// Products
export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const getProductById = async (id: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
};

export const addProduct = async (productData: {
  name: string;
  description: string;
  category: string;
  image_url: string;
}) => {
  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select();

  if (error) throw error;
  return data;
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Gallery
export const getGallery = async () => {
  const { data, error } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const addToGallery = async (galleryData: {
  title: string;
  image_url: string;
}) => {
  const { data, error } = await supabase
    .from('gallery')
    .insert([galleryData])
    .select();

  if (error) throw error;
  return data;
};

export const deleteFromGallery = async (id: string) => {
  const { error } = await supabase
    .from('gallery')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Enquiries
export const submitEnquiry = async (enquiryData: {
  name: string;
  phone: string;
  message: string;
}) => {
  const { data, error } = await supabase
    .from('enquiries')
    .insert([enquiryData])
    .select();

  if (error) throw error;
  return data;
};

export const getEnquiries = async () => {
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};