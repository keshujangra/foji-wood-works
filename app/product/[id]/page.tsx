"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import * as api from '@/lib/api';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (params.id) {
          const data = await api.getProductById(params.id as string);
          setProduct(data);
        }
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [params.id]);

  if (loading) {
    return <div style={{ minHeight: '100vh', backgroundColor: '#2C1A12', color: '#D4AF37', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontFamily: 'system-ui, sans-serif' }}>Loading Product...</div>;
  }

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#2C1A12', color: '#D4AF37', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>Product not found</h1>
        <Link href="/" style={{ color: '#e5e7eb', textDecoration: 'underline' }}>Go back to Home</Link>
      </div>
    );
  }

  // This automatically writes a WhatsApp message specific to the product they are viewing!
  const whatsappMessage = encodeURIComponent(`Hello Foji Wood Works, I am interested in your product: ${product.name}`);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#2C1A12', color: '#e5e7eb', padding: '60px 20px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Back Button */}
        <Link href="/#products" style={{ display: 'inline-flex', alignItems: 'center', color: '#D4AF37', textDecoration: 'none', marginBottom: '40px', fontWeight: 'bold', fontSize: '1.1rem' }}>
          <ArrowLeft size={24} style={{ marginRight: '8px' }} /> Back to Home
        </Link>

        {/* Product Details Box */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', backgroundColor: '#3D241A', padding: '40px', borderRadius: '16px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
          
          {/* Left Side: Product Image */}
          <div style={{ flex: '1 1 400px' }}>
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} style={{ width: '100%', height: 'auto', maxHeight: '500px', borderRadius: '12px', objectFit: 'cover', border: '1px solid rgba(212, 175, 55, 0.2)' }} />
            ) : (
              <div style={{ width: '100%', height: '400px', backgroundColor: '#1A0F0A', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>No Image Available</div>
            )}
          </div>

          {/* Right Side: Product Text & Button */}
          <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', color: '#ffffff', marginBottom: '15px', fontWeight: 'bold', lineHeight: '1.2' }}>{product.name}</h1>
            
            <span style={{ display: 'inline-block', backgroundColor: 'rgba(212, 175, 55, 0.1)', color: '#D4AF37', padding: '8px 16px', borderRadius: '6px', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '25px', width: 'fit-content', textTransform: 'capitalize', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              {product.category}
            </span>
            
            <p style={{ color: '#e5e7eb', fontSize: '1.25rem', lineHeight: '1.8', marginBottom: '40px' }}>
              {product.description}
            </p>

            {/* Direct WhatsApp Inquiry Button */}
            <a href={`https://wa.me/919466233425?text=${whatsappMessage}`} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '16px 32px', backgroundColor: '#25D366', color: '#ffffff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', border: 'none', cursor: 'pointer', transition: 'opacity 0.2s', width: 'fit-content' }}>
              <MessageCircle size={24} style={{ marginRight: '10px' }} /> Inquire on WhatsApp
            </a>
          </div>
          
        </div>
      </div>
    </div>
  );
}