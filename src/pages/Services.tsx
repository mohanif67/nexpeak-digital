import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Search, LineChart, CheckCircle2, ChevronRight, Layout, Server, Cpu, Database, Eye, Users, RefreshCw } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

export const Services: React.FC = () => {
  const servicesList = [
    {
      id: 'web-development',
      title: 'Web Development',
      icon: <Code className="w-8 h-8 text-blue-400" />,
      description: 'We develop fast, secure, and responsive web applications customized to your business goals. Utilizing cutting-edge technology like React, Next.js, Node.js, and modern databases, we build products that look beautiful and perform under pressure.',
      features: [
        'Single Page Applications (SPAs) & Server Side Rendering (SSR)',
        'E-commerce Solutions (Custom & Shopify integrations)',
        'Custom Content Management Systems (CMS) & Headless architectures',
        'RESTful API Development & Third-Party System Integrations',
        'Responsive Design & Mobile-First Implementation',
        'Performance Optimization & High-Availability Hosting Setup',
      ],
      badge: 'Development',
      accentColor: 'blue',
      subIcons: [
        { icon: <Layout className="w-5 h-5" />, label: 'Frontend UI' },
        { icon: <Server className="w-5 h-5" />, label: 'Backend API' },
        { icon: <Database className="w-5 h-5" />, label: 'Database Design' },
        { icon: <Cpu className="w-5 h-5" />, label: 'Automation' },
      ]
    },
    {
      id: 'seo-optimization',
      title: 'Search Engine Optimization (SEO)',
      icon: <Search className="w-8 h-8 text-teal-400" />,
      description: 'Increase your organic search visibility and capture high-intent traffic from users ready to buy. We look beyond basic keywords to build full search strategies that establish authority and drive long-term business growth.',
      features: [
        'Comprehensive Technical SEO Audits & Speed Fixes',
        'Advanced Keyword Research & Intent Mapping',
        'Content Strategy, Gap Analysis, & Copywriting Guidelines',
        'On-Page Optimization (Metadata, Schema Markup, Content Structure)',
        'High-Quality Backlink Campaigns & Digital PR',
        'Local SEO & Multi-Regional International Target Setups',
      ],
      badge: 'Growth',
      accentColor: 'teal',
      subIcons: [
        { icon: <Search className="w-5 h-5" />, label: 'Audits' },
        { icon: <Eye className="w-5 h-5" />, label: 'Visibility' },
        { icon: <Users className="w-5 h-5" />, label: 'Audience' },
        { icon: <RefreshCw className="w-5 h-5" />, label: 'Optimization' },
      ]
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      icon: <LineChart className="w-8 h-8 text-blue-400" />,
      description: 'Engage your potential clients through paid search, display networks, social channels, and conversion-optimized sales funnels. We focus strictly on ROI and analytics, verifying every dollar spent is aligned with revenue.',
      features: [
        'Pay-Per-Click (PPC) Campaigns (Google Ads, Bing Ads)',
        'Social Media Advertising (Meta, LinkedIn, Twitter/X, TikTok)',
        'Conversion Rate Optimization (CRO) & User Behavior Audits',
        'Email Marketing Campaign Setup, Automation & Segmentation',
        'Analytics Setup (GA4, Google Tag Manager) & Event Tracking',
        'Performance Dashboards & Monthly Strategy Syncs',
      ],
      badge: 'Acquisition',
      accentColor: 'blue',
      subIcons: [
        { icon: <LineChart className="w-5 h-5" />, label: 'ROAS Focus' },
        { icon: <Users className="w-5 h-5" />, label: 'Social Ads' },
        { icon: <Layout className="w-5 h-5" />, label: 'CRO Funnels' },
        { icon: <Database className="w-5 h-5" />, label: 'Tracking' },
      ]
    }
  ];

  return (
    <div className="relative min-h-screen bg-gray-950 pt-28 pb-20">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-4"
          >
            Our Offerings
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Digital Capabilities To <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-teal-400">
              Future-Proof
            </span> Your Business
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            We supply high-grade tech services customized for international clients looking to automate, scale, and outperform competition.
          </motion.p>
        </div>

        {/* Detailed Service Blocks */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-24"
        >
          {servicesList.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-12 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Visual / Icon Box */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                      service.accentColor === 'teal' 
                        ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' 
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {service.badge}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
                    <span className={`p-2.5 rounded-xl ${
                      service.accentColor === 'teal' ? 'bg-teal-500/10' : 'bg-blue-500/10'
                    }`}>
                      {service.icon}
                    </span>
                    {service.title}
                  </h2>

                  <p className="text-gray-400 leading-relaxed text-base md:text-lg">
                    {service.description}
                  </p>

                  {/* Sub-capabilities icons grid */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-900">
                    {service.subIcons.map((sub, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-gray-500">
                        <div className={`p-1.5 rounded-lg ${
                          service.accentColor === 'teal' ? 'bg-teal-500/5 text-teal-400' : 'bg-blue-500/5 text-blue-400'
                        }`}>
                          {sub.icon}
                        </div>
                        <span className="text-sm font-semibold text-gray-300">{sub.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features Checklist Box */}
                <div className="w-full lg:w-1/2 p-8 md:p-10 rounded-3xl bg-gray-900/40 border border-gray-800/80 glass-panel">
                  <h3 className="text-lg font-bold text-white mb-6">What's Included</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${
                          service.accentColor === 'teal' ? 'text-teal-400' : 'text-blue-500'
                        }`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-8 pt-6 border-t border-gray-800 flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">Ready to discuss details?</span>
                    <Link
                      to="/contact"
                      className={`inline-flex items-center gap-1 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-all duration-200 ${
                        service.accentColor === 'teal'
                          ? 'bg-teal-600 hover:bg-teal-500 shadow-md shadow-teal-500/10'
                          : 'bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/10'
                      }`}
                    >
                      Book Service
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* Global Delivery Section */}
        <section className="mt-32 p-8 md:p-16 rounded-3xl bg-gradient-to-r from-blue-950/20 to-slate-950/40 border border-blue-900/10 glass-panel text-center space-y-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Providing High-End Services Globally
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              We leverage cloud infrastructures, modern collaboration pipelines, and responsive communication channels to ensure seamless delivery regardless of where your company is based.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-lg shadow-blue-600/10 transition-all duration-200"
              >
                Schedule Free Audit
              </Link>
              <Link
                to="/portfolio"
                className="px-6 py-3 font-semibold text-gray-300 bg-gray-900 hover:bg-gray-800 rounded-lg border border-gray-800 transition-all duration-200"
              >
                View Selected Work
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
