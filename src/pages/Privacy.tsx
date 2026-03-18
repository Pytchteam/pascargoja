import React from 'react';
import { Section } from '../components/Section';

const Privacy = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl lg:text-6xl font-display font-bold mb-12">Privacy Policy</h1>
        <div className="prose prose-lg prose-orange max-w-none text-secondary/70 leading-relaxed space-y-8">
          <p>
            At PAS Cargo JA, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">1. Information We Collect</h2>
          <p>
            We collect personal information that you provide to us when you request a quote, contact us, or use our services. This may include your name, email address, phone number, and shipping details.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">2. How We Use Your Information</h2>
          <p>
            We use your information to provide and improve our services, communicate with you, and ensure a frictionless shipping experience.
          </p>
          
          <h2 className="text-20 font-display font-bold text-secondary">3. Data Security</h2>
          <p>
            We implement various security measures to protect your personal information from unauthorized access, use, or disclosure.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">4. Third-Party Services</h2>
          <p>
            We may use third-party services to help us provide our services. These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">5. Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal information. If you have any questions or requests, please contact us at hello@pascargoja.com.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-secondary">6. Changes to Privacy Policy</h2>
          <p>
            We reserve the right to modify this Privacy Policy at any time. Any changes will be posted on this page, and your continued use of our services constitutes acceptance of the new policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
