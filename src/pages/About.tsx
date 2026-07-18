import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Heart, Briefcase, Zap, Globe, Target } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

export const About: React.FC = () => {
  const values = [
    {
      icon: <Target className="w-5 h-5 text-blue-400" />,
      title: 'Global Standards',
      description: 'We match the highest international standards in web performance, technical SEO, and modern architectures.',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-teal-400" />,
      title: 'Bridging the Skills Gap',
      description: 'We are committed to onboarding, training, and utilizing talented tech professionals globally to bridge local skills gaps.',
    },
    {
      icon: <Zap className="w-5 h-5 text-blue-400" />,
      title: 'Agile & Efficient',
      description: 'No bloated structures. We execute fast, iterate based on data, and maintain 100% transparency.',
    },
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
            Our Agency
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            The Story Behind <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-teal-400">Nexpeak Digital</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            How a young entrepreneur set out to connect top-tier tech talent with businesses demanding elite growth.
          </motion.p>
        </div>

        {/* Narrative & Image layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Story Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-400 text-base md:text-lg leading-relaxed"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Driven by a Vision for Quality
            </h2>
            <p>
              Nexpeak Digital was founded by a young, tech-focused entrepreneur who noticed a persistent trend: international clients frequently struggled to find digital agencies that could combine high-end software development with organic search mastery.
            </p>
            <p>
              Rather than building another boilerplate digital agency, Nexpeak was launched with a single focus: **to bridge the skills gap in technology** by curating expert talent and pairing it with robust software structures. We operate globally, ensuring local businesses gain international visibility.
            </p>
            <p className="text-white font-medium border-l-2 border-blue-500 pl-4 py-1 italic bg-blue-500/5">
              "Our mission is to help companies build robust platforms and rank them where it matters. Quality tech services shouldn't have boundaries."
            </p>
          </motion.div>

          {/* Graphical/Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative p-8 rounded-3xl bg-gradient-to-tr from-gray-900 to-slate-900 border border-gray-800 glass-panel overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Global-First Culture</h3>
                  <p className="text-sm text-gray-400">Operating across timezones, we communicate cleanly and integrate directly into your workflows.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Bridging the Gap</h3>
                  <p className="text-sm text-gray-400">By training and sourcing elite developers and search strategists, we elevate standard delivery speeds.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Young & Ambitious</h3>
                  <p className="text-sm text-gray-400">Led by entrepreneurial drive, we are constantly adopting newer tools and methods to maximize outcomes.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Our Values Grid */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            The Values That Drive Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="p-8 rounded-2xl bg-gray-900/40 border border-gray-850 glass-panel hover:border-gray-700 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gray-950 border border-gray-900 flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
