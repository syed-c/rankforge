import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Gauge, Shield, Smartphone, AlertTriangle, CheckCircle } from 'lucide-react';
import Navigation from '../components/Navigation';

const TechnicalAnalysisPage = () => {
  const technicalChecks = [
    {
      category: "Performance",
      icon: Gauge,
      checks: [
        { name: "Page Load Speed", status: "warning", value: "3.2s" },
        { name: "Core Web Vitals", status: "success", value: "Passed" },
        { name: "Image Optimization", status: "error", value: "Failed" },
        { name: "Caching Strategy", status: "success", value: "Optimized" }
      ]
    },
    {
      category: "Security",
      icon: Shield,
      checks: [
        { name: "SSL Certificate", status: "success", value: "Valid" },
        { name: "HTTPS Redirect", status: "success", value: "Active" },
        { name: "Security Headers", status: "warning", value: "Partial" },
        { name: "Mixed Content", status: "success", value: "None" }
      ]
    },
    {
      category: "Mobile",
      icon: Smartphone,
      checks: [
        { name: "Mobile Friendly", status: "success", value: "Yes" },
        { name: "Responsive Design", status: "success", value: "Optimized" },
        { name: "Touch Elements", status: "warning", value: "Too Small" },
        { name: "Viewport Config", status: "success", value: "Correct" }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      default:
        return <CheckCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-8">
              <Settings className="w-4 h-4 text-blue-400 mr-2" />
              <span className="text-blue-300 text-sm font-medium">Technical SEO Analysis</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                Technical SEO
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Deep Dive Analysis
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Comprehensive technical audit covering performance, security, mobile optimization, 
              and all critical technical SEO factors that impact your search rankings.
            </p>
          </motion.div>

          {/* Technical Analysis Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {technicalChecks.map((category, categoryIndex) => (
                <motion.div
                  key={categoryIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.1 }}
                  className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/30"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.category}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {category.checks.map((check, checkIndex) => (
                      <motion.div
                        key={checkIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.6 + checkIndex * 0.05 }}
                        className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg"
                      >
                        <div className="flex items-center">
                          {getStatusIcon(check.status)}
                          <span className="text-gray-300 ml-3">{check.name}</span>
                        </div>
                        <span className="text-white font-medium">{check.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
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
              Complete Technical Audit
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Every technical aspect analyzed with precision and actionable recommendations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Site Speed Analysis", desc: "Core Web Vitals, loading times, and performance optimization" },
              { title: "Mobile Optimization", desc: "Mobile-first indexing readiness and responsive design audit" },
              { title: "Security Assessment", desc: "SSL, HTTPS, security headers, and vulnerability scanning" },
              { title: "Crawlability Check", desc: "Robots.txt, XML sitemaps, and search engine accessibility" },
              { title: "Schema Markup", desc: "Structured data implementation and rich snippets optimization" },
              { title: "URL Structure", desc: "Clean URLs, redirects, and navigation architecture analysis" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateX: 5 }}
                className="group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500"
              >
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.desc}
                </p>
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-blue-400 mr-2" />
              <span className="text-blue-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready for Technical Excellence?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Get early access to the most comprehensive technical SEO analysis tool
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:shadow-2xl"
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

export default TechnicalAnalysisPage;