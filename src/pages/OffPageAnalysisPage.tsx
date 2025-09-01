import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Users, Star, TrendingUp, AlertTriangle, Globe } from 'lucide-react';
import Navigation from '../components/Navigation';

const OffPageAnalysisPage = () => {
  const backlinks = [
    { domain: "techcrunch.com", authority: 95, type: "Editorial", status: "active" },
    { domain: "forbes.com", authority: 92, type: "Guest Post", status: "active" },
    { domain: "entrepreneur.com", authority: 88, type: "Interview", status: "pending" },
    { domain: "mashable.com", authority: 85, type: "Review", status: "active" }
  ];

  const socialMetrics = [
    { platform: "LinkedIn", followers: "12.5K", engagement: "4.2%" },
    { platform: "Twitter", followers: "8.3K", engagement: "3.8%" },
    { platform: "Facebook", followers: "15.2K", engagement: "2.9%" },
    { platform: "Instagram", followers: "6.7K", engagement: "5.1%" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 mb-8">
              <ExternalLink className="w-4 h-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">Off-Page SEO Analysis</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
                Off-Page SEO
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Authority Building
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Comprehensive backlink analysis, social signals monitoring, and authority building 
              strategies to boost your domain's credibility and search rankings.
            </p>
          </motion.div>

          {/* Backlink Analysis Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20"
          >
            {/* Backlink Profile */}
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <ExternalLink className="w-6 h-6 mr-3 text-orange-400" />
                Backlink Profile
              </h3>
              
              <div className="space-y-4">
                {backlinks.map((link, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30 hover:border-orange-500/50 transition-all"
                  >
                    <div>
                      <div className="text-white font-medium">{link.domain}</div>
                      <div className="text-gray-400 text-sm">{link.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-orange-400 font-bold">DA {link.authority}</div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        link.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {link.status}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Signals */}
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3 text-orange-400" />
                Social Signals
              </h3>
              
              <div className="space-y-4">
                {socialMetrics.map((social, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30"
                  >
                    <div className="text-white font-medium">{social.platform}</div>
                    <div className="text-right">
                      <div className="text-white font-bold">{social.followers}</div>
                      <div className="text-orange-400 text-sm">{social.engagement}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Authority Metrics */}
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
              Authority Building Strategies
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Data-driven approaches to build domain authority and online presence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Link Building",
                description: "Strategic backlink acquisition from high-authority domains",
                icon: ExternalLink,
                color: "from-orange-500 to-red-500"
              },
              {
                title: "Brand Mentions",
                description: "Monitor and optimize brand mentions across the web",
                icon: Globe,
                color: "from-red-500 to-pink-500"
              },
              {
                title: "Social Authority",
                description: "Build social signals and engagement metrics",
                icon: Star,
                color: "from-pink-500 to-purple-500"
              }
            ].map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateX: 5 }}
                className="group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${strategy.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <strategy.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-300 transition-colors">
                  {strategy.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {strategy.description}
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Build Unshakeable Authority
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Get early access to the most advanced off-page SEO analysis platform
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:shadow-2xl"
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

export default OffPageAnalysisPage;