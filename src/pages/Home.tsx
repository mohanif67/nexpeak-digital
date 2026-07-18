import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Search, LineChart, ShieldCheck, Globe, Star } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-radial-glow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-6"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Digital Services For Global Scale</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Scale Your Business With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-teal-400">
              High-Performance
            </span> Digital Solutions
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            We design, develop, and optimize premium digital experiences for international clients looking to dominate their market.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl shadow-lg shadow-blue-600/25 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 font-semibold text-gray-300 bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:text-white rounded-xl transition-all duration-200 flex items-center justify-center"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-8 border-t border-gray-900 max-w-3xl mx-auto"
          >
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-6">
              Trusted by international businesses
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-45 grayscale contrast-200">
              <span className="text-lg font-bold text-white tracking-widest">AURA.CO</span>
              <span className="text-lg font-bold text-white tracking-widest">VERTIGO</span>
              <span className="text-lg font-bold text-white tracking-widest">APEX LABS</span>
              <span className="text-lg font-bold text-white tracking-widest">ZEPHYR</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-24 bg-gray-950/40 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Premium Services Built for Scale
            </h2>
            <p className="text-gray-400">
              From coding custom platforms to ranking on search engines and building marketing funnels, we provide the full tech suite.
            </p>
          </div>

          {/* Services Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Web Dev */}
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group glow-border"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Web Development</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  High-performance, secure, and beautiful web applications crafted with React, Next.js, and modern backends.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 mt-auto group"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            {/* SEO */}
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between group glow-border"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Search Engine Optimization</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Technical audits, keyword planning, content architecture, and link-building to scale organic traffic globally.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-400 hover:text-teal-300 mt-auto group"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            {/* Marketing */}
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group glow-border"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <LineChart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Digital Marketing</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Targeted ad campaigns, tracking architectures, lead generation, and social strategies focused on maximizing ROI.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 mt-auto group"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Trust / Stats Panel */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-8 md:p-16 rounded-3xl bg-gradient-to-r from-blue-950/40 to-slate-900/40 border border-blue-900/20 glass-panel grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-extrabold text-white">99%</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-blue-400">Client Satisfaction</div>
              <p className="text-gray-500 text-sm">Our international clients consistently report outstanding feedback on our delivery speed and communication.</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-extrabold text-white">15+</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-teal-400">Countries Served</div>
              <p className="text-gray-500 text-sm">We operate seamlessly across multiple timezones to support businesses in the US, Europe, and Asia.</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-extrabold text-white">3.5x</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-blue-400">Average Traffic Lift</div>
              <p className="text-gray-500 text-sm">Our search engine optimization strategies yield long-term compounding growth in organic traffic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 bg-gray-950/60 border-t border-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Ready to Accelerate Your Digital Growth?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Get in touch with us to receive a personalized audit and quote for web development, SEO, or digital marketing.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl shadow-lg transition-all duration-200 group"
          >
            Schedule a Discovery Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

    </div>
  );
};
