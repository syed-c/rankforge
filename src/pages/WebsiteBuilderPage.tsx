import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Palette, Code, Zap, AlertTriangle, ArrowRight, Monitor, Smartphone, Tablet } from 'lucide-react';
import Navigation from '../components/Navigation';

const WebsiteBuilderPage = () => {
  const [activeDevice, setActiveDevice] = useState('desktop');
  
  const buildingSteps = [
    {
      step: 1,
      title: "Business Description",
      description: "Tell us about your business in simple words",
      icon: Globe,
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: 2,
      title: "AI Design Generation",
      description: "Our AI creates multiple design concepts",
      icon: Palette,
      color: "from-purple-500 to-pink-500"
    },
    {
      step: 3,
      title: "SEO Optimization",
      description: "Built-in SEO best practices and optimization",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500"
    },
    {
      step: 4,
      title: "Code Generation",
      description: "Clean, production-ready code generated instantly",
      icon: Code,
      color: "from-orange-500 to-red-500"
    }
  ];

  const templates = [
    { name: "Business", preview: "bg-gradient-to-br from-blue-500 to-purple-500" },
    { name: "E-commerce", preview: "bg-gradient-to-br from-emerald-500 to-teal-500" },
    { name: "Portfolio", preview: "bg-gradient-to-br from-orange-500 to-red-500" },
    { name: "Blog", preview: "bg-gradient-to-br from-pink-500 to-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 mb-8">
              <Globe className="w-4 h-4 text-indigo-400 mr-2" />
              <span className="text-indigo-300 text-sm font-medium">AI Website Builder</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Build SEO-Ready
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Websites Instantly
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              From business description to fully functional, SEO-optimized website in minutes. 
              No coding required, just describe your business and watch the magic happen.
            </p>
          </motion.div>

          {/* Interactive Website Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="flex items-center justify-center mb-8">
              <div className="flex bg-gray-800 rounded-xl p-1">
                {[
                  { id: 'desktop', icon: Monitor, label: 'Desktop' },
                  { id: 'tablet', icon: Tablet, label: 'Tablet' },
                  { id: 'mobile', icon: Smartphone, label: 'Mobile' }
                ].map((device) => (
                  <button
                    key={device.id}
                    onClick={() => setActiveDevice(device.id)}
                    className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                      activeDevice === device.id
                        ? 'bg-indigo-500 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <device.icon className="w-4 h-4 mr-2" />
                    {device.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDevice}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`mx-auto bg-gray-900 rounded-2xl border-4 border-gray-700 overflow-hidden ${
                  activeDevice === 'desktop' ? 'w-full max-w-4xl h-96' :
                  activeDevice === 'tablet' ? 'w-80 h-96' :
                  'w-64 h-96'
                }`}
              >
                <div className="h-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 p-6 flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="h-8 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-lg"></div>
                    <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="h-20 bg-gray-700 rounded-lg"></div>
                      <div className="h-20 bg-gray-700 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Building Process */}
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
              From Idea to Website in 4 Steps
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our AI-powered process transforms your business description into a complete website
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {buildingSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-indigo-500/50 transition-all duration-500"
              >
                <div className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                    {step.step}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {step.description}
                  </p>
                </div>

                {index < buildingSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-indigo-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Showcase */}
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
              Beautiful Templates for Every Business
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              AI-generated designs tailored to your industry and business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-indigo-500/50 transition-all duration-500">
                  <div className={`w-full h-40 ${template.preview} rounded-xl mb-4 group-hover:scale-105 transition-transform duration-300`}></div>
                  <h3 className="text-lg font-bold text-white text-center group-hover:text-indigo-300 transition-colors">
                    {template.name}
                  </h3>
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-indigo-400 mr-2" />
              <span className="text-indigo-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Build Your Dream Website?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Be among the first to experience AI-powered website creation
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all transform hover:shadow-2xl"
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

export default WebsiteBuilderPage;