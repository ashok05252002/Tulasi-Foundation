import React, { useEffect } from 'react';
import Header from '../components/Header';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const ContactPage = () => {
  useEffect(() => {
    document.title = 'Contact Us | Tulasi Foundation';
  }, []);

  return (
    <div className="min-h-screen bg-[#dce8dd] text-[#102c1c]">
      <Header />
      <main className="pt-24 md:pt-28 pb-4">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
