import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code, Search, LineChart, Layout } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'web-dev' | 'seo' | 'marketing';
  categoryLabel: string;
  description: string;
  gradient: string;
  techTags: string[];
}

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Web Development', value: 'web-dev' },
    { label: 'SEO Campaign', value: 'seo' },
    { label: 'Digital Marketing', value: 'marketing' },
  ];

  const projectsList: Project[] = [
    {
      id: 1,
      title: 'Aura E-Commerce Platform',
      category: 'web-dev',
      categoryLabel: 'Web Development',
      description: 'A headless e-commerce store built with React, Shopify Storefront API, and custom inventory automation.',
      gradient: 'from-blue-600 to-indigo-900',
      techTags: ['React', 'Next.js', 'Shopify API', 'Tailwind'],
    },
    {
      id: 2,
      title: 'SaaS Analytics Dashboard',
      category: 'web-dev',
      categoryLabel: 'Web Development',
      description: 'Real-time monitoring panel displaying cloud statistics, data logs, and multi-tenant billing metrics.',
      gradient: 'from-blue-900 via-indigo-950 to-teal-950',
      techTags: ['TypeScript', 'Vite', 'Recharts', 'Tailwind'],
    },
    {
      id: 3,
      title: 'Global Travel Engine Search',
      category: 'seo',
      categoryLabel: 'SEO Optimization',
      description: 'SEO strategy and structure redesign that grew organic bookings by 240% in six months.',
      gradient: 'from-teal-600 to-emerald-900',
      techTags: ['SEO Audit', 'Content Strategy', 'Link Building'],
    },
    {
      id: 4,
      title: 'Fintech Funnel & Lead Gen',
      category: 'marketing',
      categoryLabel: 'Digital Marketing',
      description: 'Multi-channel acquisition model scaling monthly signups for a digital bank with highly targeted ads.',
      gradient: 'from-blue-800 to-slate-900',
      techTags: ['Google Ads', 'Meta Advertising', 'CRO Funnels'],
    },
    {
      id: 5,
      title: 'Apex Labs Identity & Web',
      category: 'web-dev',
      categoryLabel: 'Web Development',
      description: 'Brand-focused interactive promotional landing page with high-end WebGL animations and responsiveness.',
      gradient: 'from-slate-800 to-teal-850',
      techTags: ['React', 'Three.js', 'Framer Motion'],
    },
    {
      id: 6,
      title: 'SaaS SEO Authority Scaling',
      category: 'seo',
      categoryLabel: 'SEO Optimization',
      description: 'Architecting cluster content pages to capture high-intent commercial terms in B2B software space.',
      gradient: 'from-teal-900 to-cyan-950',
      techTags: ['Topic Clustering', 'Semantic SEO', 'Technical SEO'],
    },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsList
    : projectsList.filter(p => p.category === activeFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web-dev':
        return <Code className="w-3.5 h-3.5" />;
      case 'seo':
        return <Search className="w-3.5 h-3.5" />;
      case 'marketing':
        return <LineChart className="w-3.5 h-3.5" />;
      default:
        return <Layout className="w-3.5 h-3.5" />;
    }
  };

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
            Showcase
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Our Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-teal-400">Client Work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            A curated list of our web development, SEO campaigns, and digital marketing setups. Hover over cards to explore tech details.
          </motion.p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15'
                  : 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-850'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={project.id}
                className="group relative flex flex-col justify-between rounded-2xl bg-gray-900/40 border border-gray-850/80 overflow-hidden hover:border-gray-700/60 transition-all duration-300 glow-border"
              >
                <div>
                  
                  {/* Image/Gradient Placeholder */}
                  <div className={`w-full aspect-video bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center p-6 transition-all duration-500 group-hover:brightness-105`}>
                    
                    {/* Floating Tech Badges */}
                    <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/40 text-white backdrop-blur-md border border-white/10">
                        {getCategoryIcon(project.category)}
                        {project.categoryLabel}
                      </span>
                    </div>

                    {/* Logo/Watermark placeholder */}
                    <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500">
                      <span className="text-xl font-black text-white/90">NP</span>
                    </div>

                    {/* Background Grid Pattern Overlay */}
                    <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                  </div>

                  {/* Card Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-200 mb-2.5 flex items-center justify-between">
                      {project.title}
                      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Badges */}
                <div className="px-6 pb-6 pt-2 border-t border-gray-900 flex flex-wrap gap-1.5 mt-auto">
                  {project.techTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded bg-gray-950 text-[10px] font-semibold text-gray-500 border border-gray-900 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <section className="mt-24 p-8 md:p-12 rounded-3xl bg-gray-900/30 border border-gray-850/80 glass-panel flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white">Have a custom project in mind?</h3>
            <p className="text-gray-400 max-w-xl">
              We develop tailored web application architectures, complete search engine dominance strategies, and ROI scaling models.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-md transition-all duration-200 shrink-0"
          >
            Discuss Your Project
          </Link>
        </section>

      </div>
    </div>
  );
};
