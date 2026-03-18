import React from 'react';
import { Section } from '../components/Section';

const Terms = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl lg:text-6xl font-display font-bold mb-12">Terms of Service</h1>
        <div className="prose prose-lg prose-orange max-w-none text-secondary/70 leading-relaxed space-y-8">
          <p>
            Welcome to PAS Cargo JA. By using our website and services, you agree to comply with and be bound by the following terms and conditions.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">1. Use of Services</h2>
          <p>
            Our services are provided for the purpose of shipping and logistics. You agree to use these services only for lawful purposes and in accordance with these terms.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">2. User Responsibilities</h2>
          <p>
            You are responsible for providing accurate information for quotes, documentation, and tracking. Any delays or issues caused by inaccurate information are your responsibility.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">3. Limitation of Liability</h2>
          <p>
            PAS Cargo JA is not liable for any indirect, incidental, or consequential damages arising from the use of our services or website.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">4. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Any changes will be posted on this page, and your continued use of our services constitutes acceptance of the new terms.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">5. Contact Us</h2>
          <p>
            If you have any questions about these terms, please contact us at hello@pascargoja.com.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
