import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, ArrowUpRight, Code2, Link2, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <MessageCircle className="w-4 h-4" />, url: '#', name: 'Twitter' },
    { icon: <Link2 className="w-4 h-4" />, url: '#', name: 'LinkedIn' },
    { icon: <Code2 className="w-4 h-4" />, url: '#', name: 'GitHub' },
  ];

  return (
    <footer className="border-t border-gray-900 bg-gray-950/80 backdrop-blur-md pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-teal-400 flex items-center justify-center font-bold text-white">
              N
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Nexpeak<span className="text-blue-500 font-medium">.</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-500">
            A premium digital agency delivering web development, high-ranking SEO, and ROI-driven marketing services to international clients.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors duration-200">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-white transition-colors duration-200">Our Portfolio</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Services Column */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/services" className="hover:text-white transition-colors duration-200">Web Development</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors duration-200">SEO Strategy</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors duration-200">Digital Marketing</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors duration-200">Custom Tech Solutions</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500" />
              <a href="mailto:hello@nexpeakdigital.com" className="hover:text-white transition-colors duration-200">
                hello@nexpeakdigital.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-400" />
              <span className="text-gray-500">Based internationally</span>
            </li>
            <li>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-blue-300 group"
              >
                Start a project
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
        <p>© {currentYear} Nexpeak Digital. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
