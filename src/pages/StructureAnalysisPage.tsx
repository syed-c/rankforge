import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Sigma as Sitemap, Link, Navigation, AlertTriangle, ArrowRight } from 'lucide-react';
import NavigationComponent from '../components/Navigation';

const StructureAnalysisPage = () => {
  const structureElements = [
    {
      title: "Site Architecture",
      description: "Analyze your website's hierarchical structure and navigation flow",
      icon: Layout,
      metrics: ["Depth Analysis", "Internal Linking", "Page Hierarchy", "User Flow"]
    },
    {
      title: "URL Structure",
      description: "Optimize URL patterns for better crawling and user experience",
      icon: Link,
      metrics: ["URL Patterns", "Redirects", "Canonical Tags", "Parameter Handling"]
    },
    {
      title: "Navigation Analysis",
      description: "Evaluate navigation menus, breadcrumbs, and site organization",
      icon: Navigation,
      metrics: ["Menu Structure", "Breadcrumbs", "Footer Links", "Search Function"]
    },
    {
      title: "XML Sitemaps",
      description: "Generate and optimize XML sitemaps for search engines",
      icon: Sitemap,
      metrics: ["Sitemap Generation", "Priority Settings", "Update Frequency", "Error Detection"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900">
      <NavigationComponent />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 mb-8">
              <Layout className="w-4 h-4 text-emerald-400 mr-2" />
              <span className="text-emerald-300 text-sm font-medium">Website Structure Analysis</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent">
                Website Structure
              </span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Optimization
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Analyze and optimize your website's architecture, navigation, and internal linking 
              structure for maximum crawlability and user experience.
            </p>
          </motion.div>

          {/* Interactive Structure Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Website Structure Visualization</h3>
              <p className="text-gray-400">Interactive representation of your site's architecture</p>
            </div>
            
            {/* Animated Site Structure */}
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center space-y-8"
              >
                {/* Homepage */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-32 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-2xl"
                >
                  <span className="text-white font-bold">Homepage</span>
                </motion.div>
                
                {/* Level 1 Pages */}
                <div className="flex space-x-8">
                  {['About', 'Services', 'Blog', 'Contact'].map((page, index) => (
                    <motion.div
                      key={page}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.1, rotateY: 10 }}
                      className="w-24 h-16 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center shadow-xl border border-gray-600"
                    >
                      <span className="text-white text-sm font-medium">{page}</span>
                    </motion.div>
                  ))}
                </div>
                
                {/* Level 2 Pages */}
                <div className="flex space-x-4">
                  {['Service 1', 'Service 2', 'Post 1', 'Post 2'].map((page, index) => (
                    <motion.div
                      key={page}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center shadow-lg border border-gray-500"
                    >
                      <span className="text-white text-xs">{page}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1 }}
                  d="M 50% 25% L 25% 50% M 50% 25% L 50% 50% M 50% 25% L 75% 50%"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#14B8A6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Analysis Categories */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Structure Analysis Components
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive analysis of every structural element that impacts SEO
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {structureElements.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, rotateY: 5 }}
                className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <element.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors">
                  {element.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {element.description}
                </p>
                
                <div className="space-y-2">
                  {element.metrics.map((metric, metricIndex) => (
                    <motion.div
                      key={metricIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + metricIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center text-sm text-gray-500"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 text-emerald-400" />
                      {metric}
                    </motion.div>
                  ))}
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-12 border border-gray-700/50"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-emerald-400 mr-2" />
              <span className="text-emerald-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Optimize Your Site Structure
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Be the first to access advanced website structure analysis and optimization
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:shadow-2xl"
              >
                Meet with Founder
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all transform hover:shadow-2xl"
              >
                Join Whitelist
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default StructureAnalysisPage;