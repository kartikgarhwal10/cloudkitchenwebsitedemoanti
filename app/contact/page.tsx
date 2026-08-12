'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/toast-context';

export default function ContactPage() {
  const { success } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    success('Message received! Our team will get back to you shortly.');
  };

  return (
    <div className="py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>We Are Here For You</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-dark tracking-tight">
            Get In Touch With Our Kitchen
          </h1>
          <p className="text-sm sm:text-base text-brand-gray-600">
            Have questions about party catering, bulk orders, or your delivery? Reach out to us anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card space-y-6">
              <h2 className="font-heading font-black text-xl text-brand-dark pb-3 border-b border-stone-100">
                Contact Information
              </h2>

              <div className="space-y-4 text-sm text-brand-gray-700">
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">Kitchen Facility</p>
                    <p className="text-xs text-brand-gray-500 mt-0.5">
                      Plot 42, Queens Road, Vaishali Nagar, Jaipur, Rajasthan 302021
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">Phone & Support</p>
                    <p className="text-xs text-brand-gray-500 mt-0.5">+91 98290 12345</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">WhatsApp Kitchen Order</p>
                    <p className="text-xs text-brand-gray-500 mt-0.5">+91 98290 12345 (Instant Chat)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">Email Inquiries</p>
                    <p className="text-xs text-brand-gray-500 mt-0.5">orders@urbantadka.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-dark">Operating Hours</p>
                    <p className="text-xs text-brand-gray-500 mt-0.5">
                      Monday – Sunday: 11:00 AM – 11:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Banner */}
            <div className="bg-emerald-600 text-white rounded-3xl p-6 shadow-md flex items-center justify-between">
              <div>
                <h3 className="font-heading font-black text-base">Instant WhatsApp Support</h3>
                <p className="text-xs text-emerald-100 mt-0.5">Talk directly with our head chef</p>
              </div>
              <a
                href="https://wa.me/919829012345"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold px-4 py-2.5 rounded-xl shadow"
              >
                OPEN CHAT
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-card">
            <h2 className="font-heading font-black text-2xl text-brand-dark mb-2">
              Send Us a Direct Message
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mb-6">
              Fill out the details below and we will respond in less than 30 minutes.
            </p>

            {isSubmitted ? (
              <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-heading font-bold text-lg text-emerald-950">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                  Thank you for reaching out to Urban Tadka Kitchen. Our support staff is reviewing your request.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', phone: '', email: '', message: '' });
                  }}
                  className="bg-emerald-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Message / Feedback / Bulk Inquiry *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we assist your food experience today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white font-heading font-bold text-sm py-4 rounded-2xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
