"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Menu, X, Star, CheckCircle, MapPin, Map } from 'lucide-react';
import * as api from '@/lib/api';

const translations = {
  en: {
    nav: { home: "Home", products: "Products", gallery: "Gallery", about: "About Us", contact: "Contact Us" },
    hero: { title: "Premium Traditional Charpai Crafted With Strength & Tradition", subtitle: "Quality Charpai and Charpai Parts Manufacturer" },
    products: { title: "Our Premium Products" },
    whyUs: {
      title: "Why Choose Us",
      items: [
        { title: "Traditional Craftsmanship", desc: "Generations of woodworking expertise." },
        { title: "Premium Materials", desc: "Only the finest, most durable wood selected." },
        { title: "Custom Sizes", desc: "Built to your exact requirements." },
        { title: "Affordable Prices", desc: "Factory-direct pricing without the middleman." }
      ]
    },
    reviews: {
      title: "Customer Reviews",
      feedbacks: [
        { name: "Rahul S.", text: "The quality of the designer charpai is unmatched. Truly premium work." },
        { name: "Amit K.", text: "Ordered custom parts for an old family charpai. Perfect fit and finish!" },
        { name: "Vikram P.", text: "Excellent craftsmanship and very polite service. Highly recommended." }
      ]
    },
    contact: { title: "Contact Us", address: "828/33, Kath Mandi, Rohtak, Haryana, India", send: "Send Message", name: "Your Name", phone: "Phone Number", message: "Message" },
    footer: "© 2026 Foji Wood Works. All Rights Reserved."
  },
  hi: {
    nav: { home: "होम", products: "उत्पाद", gallery: "गैलरी", about: "हमारे बारे में", contact: "संपर्क करें" },
    hero: { title: "मजबूती और परंपरा के साथ तैयार की गई प्रीमियम पारंपरिक चारपाई", subtitle: "गुणवत्तापूर्ण चारपाई और चारपाई के पुर्जों के निर्माता" },
    products: { title: "हमारे प्रीमियम उत्पाद" },
    whyUs: {
      title: "हमें क्यों चुनें",
      items: [
        { title: "पारंपरिक शिल्प कौशल", desc: "पीढ़ियों की लकड़ी की कारीगरी का अनुभव।" },
        { title: "प्रीमियम सामग्री", desc: "केवल बेहतरीन, सबसे टिकाऊ लकड़ी का चयन।" },
        { title: "कस्टम आकार", desc: "आपकी सटीक आवश्यकताओं के अनुसार निर्मित।" },
        { title: "किफायती मूल्य", desc: "बिना किसी बिचौलिए के सीधे कारखाने की कीमत।" }
      ]
    },
    reviews: {
      title: "ग्राहक समीक्षा",
      feedbacks: [
        { name: "राहुल एस.", text: "डिजाइनर चारपाई की गुणवत्ता बेजोड़ है। वास्तव में प्रीमियम काम।" },
        { name: "अमित के.", text: "पुरानी पारिवारिक चारपाई के लिए कस्टम पार्ट्स मंगवाए। एकदम सही फिटिंग!" },
        { name: "विक्रम पी.", text: "उत्कृष्ट शिल्प कौशल और बहुत विनम्र सेवा। अत्यधिक अनुशंसित।" }
      ]
    },
    contact: { title: "संपर्क करें", address: "828/33, काठ मंडी, रोहतक, हरियाणा, भारत", send: "संदेश भेजें", name: "आपका नाम", phone: "फोन नंबर", message: "संदेश" },
    footer: "© 2026 फौजी वुड वर्क्स। सर्वाधिकार सुरक्षित।"
  }
};

export default function Home() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dbProducts, setDbProducts] = useState<any[]>([]);
  const [dbGallery, setDbGallery] = useState<any[]>([]);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const fetchLiveContent = async () => {
      try {
        const [productsData, galleryData] = await Promise.all([api.getProducts(), api.getGallery()]);
        setDbProducts(productsData);
        setDbGallery(galleryData);
      } catch (error) {
        console.error("Failed to load live data", error);
      }
    };
    fetchLiveContent();
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.submitEnquiry(contactForm);
      alert(lang === 'en' ? 'Message sent successfully!' : 'संदेश सफलतापूर्वक भेजा गया!');
      setContactForm({ name: '', phone: '', message: '' });
    } catch (error) {
      alert('Failed to send message. Please try again.');
    }
    setIsSubmitting(false);
  };

  return (
    <div style={{ backgroundColor: '#2C1A12', color: '#e5e7eb', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* CUSTOM CSS TO FIX TAILWIND & MOBILE OVERFLOW ISSUE */}
      <style>{`
        * { box-sizing: border-box; }
        html, body { overflow-x: hidden; margin: 0; padding: 0; width: 100vw; }
        .nav-links { display: none; }
        .mobile-menu-btn { display: block; }
        @media (min-width: 768px) {
          .nav-links { display: flex !important; gap: 2rem; align-items: center; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>

      {/* NAVIGATION */}
      <nav style={{ position: 'fixed', width: '100%', zIndex: 50, backgroundColor: 'rgba(26, 15, 10, 0.95)', borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
            
            {/* LOGO */}
            <img src="/logo.png" alt="Foji Wood Works" style={{ maxHeight: '55px', maxWidth: '150px', objectFit: 'contain' }} />
            
            {/* DESKTOP LINKS (Hidden on Mobile) */}
            <div className="nav-links">
              {Object.entries(t.nav).map(([key, value]) => (
                <a key={key} href={`#${key}`} style={{ textDecoration: 'none', color: '#e5e7eb', fontWeight: '500' }}>{value}</a>
              ))}
            </div>
            
            {/* SINGLE LANGUAGE BUTTON & MOBILE MENU */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <button 
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')} 
                style={{ padding: '6px 16px', border: '1px solid #D4AF37', color: '#D4AF37', borderRadius: '4px', background: 'transparent', cursor: 'pointer', fontWeight: 'bold' }}>
                {lang === 'en' ? 'हिंदी' : 'English'}
              </button>
              
              <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ color: '#D4AF37', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

          </div>
        </div>
        
        {/* MOBILE DROPDOWN MENU */}
        {isMenuOpen && (
          <div className="mobile-menu-btn" style={{ backgroundColor: '#3D241A', padding: '10px 20px', borderTop: '1px solid rgba(212, 175, 55, 0.2)' }}>
            {Object.entries(t.nav).map(([key, value]) => (
              <a key={key} href={`#${key}`} onClick={() => setIsMenuOpen(false)} style={{ display: 'block', padding: '12px 0', textDecoration: 'none', color: '#e5e7eb', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{value}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" style={{ paddingTop: '150px', paddingBottom: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '90vh', backgroundImage: "linear-gradient(to bottom, rgba(44, 26, 18, 0.8), rgba(44, 26, 18, 0.9)), url('https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', padding: '0 20px', width: '100%' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: '900', color: '#ffffff', marginBottom: '20px', lineHeight: '1.2' }}>{t.hero.title}</h1>
          <p style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: '#D4AF37', marginBottom: '50px' }}>{t.hero.subtitle}</p>

          <div style={{ backgroundColor: 'rgba(26, 15, 10, 0.85)', border: '1px solid rgba(212, 175, 55, 0.3)', padding: '25px', borderRadius: '16px', margin: '0 auto', width: '100%', maxWidth: '600px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#e5e7eb', marginBottom: '20px', fontWeight: 'normal' }}>Contact Number with WhatsApp</h3>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '1.4rem', fontWeight: 'bold', color: '#ffffff' }}>
                <Phone size={24} style={{ color: '#D4AF37', marginRight: '10px' }} /> +91 94662 33425
              </div>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '1.4rem', fontWeight: 'bold', color: '#ffffff' }}>
                <Phone size={24} style={{ color: '#D4AF37', marginRight: '10px' }} /> +91 94664 48525
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
              <a href="https://wa.me/919466233425" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 24px', backgroundColor: '#25D366', color: '#ffffff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
                <MessageCircle size={20} style={{ marginRight: '8px' }} /> WhatsApp Us
              </a>
              <a href="tel:+919466233425" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 24px', backgroundColor: '#D4AF37', color: '#1A0F0A', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
                <Phone size={20} style={{ marginRight: '8px' }} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" style={{ backgroundColor: '#3D241A', padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#D4AF37', borderBottom: '3px solid #D4AF37', display: 'inline-block', paddingBottom: '10px', marginBottom: '50px' }}>{t.products.title}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {dbProducts.length > 0 ? dbProducts.map((item, idx) => (
              <Link href={`/product/${item.id}`} key={idx} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ backgroundColor: '#2C1A12', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.2)', overflow: 'hidden', height: '100%', cursor: 'pointer' }}>
                  {item.image_url ? <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '250px', backgroundColor: '#1A0F0A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Star color="rgba(212, 175, 55, 0.2)" size={48}/></div>}
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '10px' }}>{item.name}</h3>
                    <p style={{ color: '#9ca3af', lineHeight: '1.6' }}>{item.description}</p>
                  </div>
                </div>
              </Link>
            )) : <p style={{ color: '#9ca3af', width: '100%' }}>No products available yet.</p>}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" style={{ backgroundColor: '#2C1A12', padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#D4AF37', borderBottom: '3px solid #D4AF37', display: 'inline-block', paddingBottom: '10px', marginBottom: '50px' }}>{t.nav.gallery}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {dbGallery.length > 0 ? dbGallery.map((img, i) => (
              <img key={i} src={img.image_url} alt="Gallery" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(212, 175, 55, 0.2)' }} />
            )) : <p style={{ color: '#9ca3af', width: '100%' }}>No images in gallery yet.</p>}
          </div>
        </div>
      </section>

      {/* ABOUT / WHY US SECTION */}
      <section id="about" style={{ backgroundColor: '#3D241A', padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#D4AF37', borderBottom: '3px solid #D4AF37', display: 'inline-block', paddingBottom: '10px', marginBottom: '50px' }}>{t.whyUs.title}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {t.whyUs.items.map((item, idx) => (
              <div key={idx} style={{ backgroundColor: '#2C1A12', padding: '30px 20px', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <CheckCircle color="#D4AF37" size={48} style={{ marginBottom: '20px' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '15px' }}>{item.title}</h3>
                <p style={{ color: '#9ca3af', lineHeight: '1.6' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" style={{ backgroundColor: '#1A0F0A', padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#D4AF37', borderBottom: '3px solid #D4AF37', display: 'inline-block', paddingBottom: '10px', marginBottom: '60px' }}>{t.contact.title}</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginBottom: '60px', width: '100%' }}>
            
            {/* Address Box */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <MapPin color="#D4AF37" size={40} style={{ marginBottom: '15px' }} />
              <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '10px' }}>Address</h4>
              <p style={{ color: '#e5e7eb', fontSize: '1.2rem', marginBottom: '15px' }}>{t.contact.address}</p>
              
              {/* Google Maps Button */}
              <a href="https://www.google.com/maps/search/?api=1&query=828%2F33%2C+Kath+Mandi%2C+Rohtak%2C+Haryana%2C+India" target="_blank" rel="noreferrer" 
                 style={{ padding: '10px 20px', backgroundColor: '#2C1A12', border: '1px solid #D4AF37', color: '#D4AF37', textDecoration: 'none', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                <Map size={18} /> View on Google Maps
              </a>
            </div>

            {/* Contact Box */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Phone color="#D4AF37" size={40} style={{ marginBottom: '15px' }} />
              <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '10px' }}>Contact Number & WhatsApp</h4>
              <p style={{ color: '#e5e7eb', fontSize: '1.3rem', marginBottom: '8px' }}>+91 94662 33425</p>
              <p style={{ color: '#e5e7eb', fontSize: '1.3rem' }}>+91 94664 48525</p>
            </div>
          </div>

          {/* Centered Form */}
          <form onSubmit={handleContactSubmit} style={{ backgroundColor: '#2C1A12', padding: '25px', borderRadius: '16px', border: '1px solid rgba(212, 175, 55, 0.2)', width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h3 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '10px' }}>Send us a message</h3>
            <input type="text" placeholder={t.contact.name} value={contactForm.name} onChange={(e) => setContactForm({...contactForm, name: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '8px', backgroundColor: '#1A0F0A', border: '1px solid #4b5563', color: '#ffffff', outline: 'none', fontSize: '1rem' }} />
            <input type="tel" placeholder={t.contact.phone} value={contactForm.phone} onChange={(e) => setContactForm({...contactForm, phone: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '8px', backgroundColor: '#1A0F0A', border: '1px solid #4b5563', color: '#ffffff', outline: 'none', fontSize: '1rem' }} />
            <textarea rows={4} placeholder={t.contact.message} value={contactForm.message} onChange={(e) => setContactForm({...contactForm, message: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '8px', backgroundColor: '#1A0F0A', border: '1px solid #4b5563', color: '#ffffff', outline: 'none', resize: 'vertical', fontSize: '1rem' }}></textarea>
            <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: '15px', backgroundColor: '#D4AF37', color: '#1A0F0A', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', cursor: 'pointer', opacity: isSubmitting ? 0.7 : 1, marginTop: '10px' }}>
              {isSubmitting ? 'Sending...' : t.contact.send}
            </button>
          </form>
        </div>
      </section>

      <footer style={{ backgroundColor: '#1A0F0A', padding: '30px', textAlign: 'center', borderTop: '1px solid rgba(212, 175, 55, 0.2)' }}>
        <p style={{ color: '#6b7280' }}>{t.footer}</p>
      </footer>
    </div>
  );
}