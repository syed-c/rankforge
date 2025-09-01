import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Sparkles, Target, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';
import Navigation from '../components/Navigation';

const ContentGenerationPage = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  
  const contentTypes = [
    {
      type: "Blog Posts",
      description: "SEO-optimized blog articles that rank and convert",
      icon: PenTool,
      color: "from-purple-500 to-pink-500",
      examples: ["How-to Guides", "Industry News", "Product Reviews", "Case Studies"]
    },
    {
      type: "Landing Pages",
      description: "High-converting landing page copy with SEO focus",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      examples: ["Product Pages", "Service Pages", "About Us", "Contact Forms"]
    },
    {
      type: "Meta Content",
      description: "Titles, descriptions, and meta tags for better rankings",
      icon: Sparkles,
      color: "from-emerald-500 to-teal-500",
      examples: ["Meta Titles", "Meta Descriptions", "Alt Text", "Schema Markup"]
    },
    {
      type: "Social Media",
      description: "Engaging social content that drives traffic",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      examples: ["Social Posts", "Captions", "Hashtags", "Stories"]
    }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-8">
              <PenTool className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-purple-300 text-sm font-medium">AI Content Generation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                SEO Content
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                That Ranks & Converts
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              AI-powered content generation that's 99.9% guaranteed to boost your rankings. 
              Create compelling, SEO-optimized content that resonates with your audience.
            </p>
          </motion.div>

          {/* Content Generation Demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Content Generator</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2">Content Type</label>
                    <select className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none">
                      <option>Blog Post</option>
                      <option>Landing Page</option>
                      <option>Product Description</option>
                      <option>Meta Description</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Target Keywords</label>
                    <input 
                      type="text" 
                      placeholder="SEO optimization, content marketing"
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Tone</label>
                    <select className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none">
                      <option>Professional</option>
                      <option>Casual</option>
                      <option>Technical</option>
                      <option>Friendly</option>
                    </select>
                  </div>
                  <motion.button
                    onClick={handleGenerate}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Generate Content
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
              
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/30">
                <h4 className="text-lg font-bold text-white mb-4">Generated Content Preview</h4>
                <AnimatePresence>
                  {isGenerating ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        ></motion.div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      <div className="h-4 bg-gray-600 rounded w-full"></div>
                      <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-600 rounded w-5/6"></div>
                      <div className="h-4 bg-gray-600 rounded w-2/3"></div>
                      <div className="h-4 bg-gray-600 rounded w-4/5"></div>
                      <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Types */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {contentTypes.map((content, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, rotateX: 5 }}
                className="group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${content.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <content.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                  {content.type}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {content.description}
                </p>
                
                <div className="space-y-2">
                  {content.examples.map((example, exampleIndex) => (
                    <div key={exampleIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      {example}
                    </div>
                  ))}
                </div>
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-purple-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Transform Your Content Strategy
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Get early access to AI content generation that guarantees ranking improvements
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:shadow-2xl"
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

export default ContentGenerationPage;