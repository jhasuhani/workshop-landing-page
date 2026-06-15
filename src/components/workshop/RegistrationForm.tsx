'use client';

import { useState, FormEvent } from 'react';
import { User, Mail, Phone } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage('');
    setIsSuccess(null);

    // Simple length check before sending
    if (formData.name.trim().length < 2 || formData.phone.trim().length < 10) {
      setIsLoading(false);
      setIsSuccess(false);
      setStatusMessage('Please enter a valid Name and 10-digit Phone number.');
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const res = await fetch('http://localhost:5000/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        setStatusMessage("Registration successful! We'll send details via email shortly. 🎉");
        setFormData({ name: '', email: '', phone: '' });
      } else {
        setIsSuccess(false);
        setStatusMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setIsSuccess(false);
      setStatusMessage('Could not connect to the server. Please check your backend.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="register" className="py-20 relative bg-gradient-to-b from-white to-workshop-bg">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-workshop-orange font-semibold uppercase tracking-widest text-sm mb-3">
            Limited Seats
          </p>
          <h2 className="section-title text-3xl md:text-5xl mb-4 font-bold">
            Register Now
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base">
            Secure your child&apos;s spot in this exciting summer workshop!
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-lg mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >
            {/* Name Input */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                Child&apos;s Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your child's full name"
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 bg-gray-50/50 text-gray-800 focus:outline-none focus:border-workshop-orange"
              />
            </div>

            {/* Email Input */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" />
               Parent&apos;s Number
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="parent@example.com"
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 bg-gray-50/50 text-gray-800 focus:outline-none focus:border-workshop-orange"
              />
            </div>

            {/* Phone Input */}
            <div className="mb-8">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" />
                Phone Number
              </label>
              <input
                type="tel"
                required
                maxLength={10}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter 10-digit mobile number"
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 bg-gray-50/50 text-gray-800 focus:outline-none focus:border-workshop-orange"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl btn-gradient text-white font-semibold text-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? 'Submitting...' : 'Enroll Now — ₹2,999'}
            </button>

            {/* Status Message Box */}
            {statusMessage && (
              <div className={`mt-5 p-4 rounded-xl text-sm border ${
                isSuccess ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-600'
              }`}>
                {statusMessage}
              </div>
            )}
          </form>

          {/* Trust note */}
          <p className="text-center text-gray-400 text-sm mt-6">
            🔒 Your information is safe and will only be used for workshop registration
          </p>
        </div>
      </div>
    </section>
  );
}