import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Globe, Send, CheckCircle2, MessageSquare, ArrowUpRight, Code2, Link, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'web-dev',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: 'web-dev', message: '' });
      // Reset success banner after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const socialLinks = [
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Twitter / X', url: '#' },
    { icon: <Link className="w-5 h-5" />, label: 'LinkedIn', url: '#' },
    { icon: <Code2 className="w-5 h-5" />, label: 'GitHub', url: '#' },
  ];

  return (
    <div className="relative min-h-screen bg-gray-950 pt-28 pb-20">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-4"
          >
            Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Let's Discuss <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-teal-400">Your Project</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Fill out the form or reach out directly to kickstart your next digital milestone. We respond to all inquiries within 24 hours.
          </motion.p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Info Side (Col 5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact Info */}
            <div className="p-8 rounded-3xl bg-gray-900/40 border border-gray-850 glass-panel space-y-6">
              <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                Contact Details
              </h2>
              
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase">Email Us</div>
                  <a href="mailto:hello@nexpeakdigital.com" className="text-white hover:text-blue-400 transition-colors font-medium">
                    hello@nexpeakdigital.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase">Global Office</div>
                  <div className="text-white font-medium">Remote & Flexible Operations</div>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase">Coverage hours</div>
                  <div className="text-white font-medium">08:00 - 18:00 UTC (Mon - Fri)</div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-8 rounded-3xl bg-gray-900/40 border border-gray-850 glass-panel">
              <h3 className="text-lg font-bold text-white mb-4">Connect on Social</h3>
              <div className="space-y-3">
                {socialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-950/60 hover:bg-blue-600/10 border border-gray-900 hover:border-blue-500/30 text-gray-400 hover:text-white transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      {link.icon}
                      <span className="text-sm font-semibold">{link.label}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Form Side (Col 7) */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl bg-gray-900/40 border border-gray-850 glass-panel">
              
              <h3 className="text-xl font-bold text-white mb-6">Send Us a Message</h3>
              
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-3 mb-6"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your message has been sent successfully. We will get back to you shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-gray-950 border border-gray-850 hover:border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl text-white transition-colors duration-200 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-gray-950 border border-gray-850 hover:border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl text-white transition-colors duration-200 text-sm"
                  />
                </div>

                {/* Subject Selection */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Project Service
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-950 border border-gray-850 hover:border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl text-gray-400 focus:text-white transition-colors duration-200 text-sm"
                  >
                    <option value="web-dev">Web Development</option>
                    <option value="seo">SEO Strategy & Auditing</option>
                    <option value="marketing">Digital Marketing Campaign</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Briefly describe your project goals, timelines, or questions..."
                    className="w-full px-4 py-3 bg-gray-950 border border-gray-850 hover:border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl text-white transition-colors duration-200 text-sm resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
