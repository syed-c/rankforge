import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Palette, Wand2, Download, AlertTriangle, RefreshCw } from 'lucide-react';
import Navigation from '../components/Navigation';

const ImageGenerationPage = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  
  const imageStyles = [
    { id: 'photorealistic', name: 'Photorealistic', preview: 'bg-gradient-to-br from-blue-500 to-purple-500' },
    { id: 'illustration', name: 'Illustration', preview: 'bg-gradient-to-br from-emerald-500 to-teal-500' },
    { id: 'abstract', name: 'Abstract', preview: 'bg-gradient-to-br from-orange-500 to-red-500' },
    { id: 'minimalist', name: 'Minimalist', preview: 'bg-gradient-to-br from-gray-500 to-gray-700' }
  ];

  const generatedImages = [
    { id: 1, prompt: "Modern office workspace", style: "Photorealistic" },
    { id: 2, prompt: "Digital marketing concept", style: "Illustration" },
    { id: 3, prompt: "Team collaboration", style: "Abstract" },
    { id: 4, prompt: "Business growth chart", style: "Minimalist" }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-pink-900 to-gray-900">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 mb-8">
              <Image className="w-4 h-4 text-pink-400 mr-2" />
              <span className="text-pink-300 text-sm font-medium">AI Image Generation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent">
                Ultra Realistic
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Image Generation
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Create stunning, high-quality images perfectly tailored for your content. 
              From blog headers to social media graphics, generate exactly what you need.
            </p>
          </motion.div>

          {/* Image Generator Interface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Generator Controls */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Image Generator</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-3">Describe your image</label>
                    <textarea 
                      placeholder="A modern office workspace with natural lighting, minimalist design, and technology elements..."
                      className="w-full h-24 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none resize-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-3">Style</label>
                    <div className="grid grid-cols-2 gap-3">
                      {imageStyles.map((style) => (
                        <motion.div
                          key={style.id}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedStyle(style.id)}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            selectedStyle === style.id
                              ? 'bg-pink-500/20 border-pink-500/50'
                              : 'bg-gray-800/50 border-gray-700/30 hover:border-pink-500/30'
                          }`}
                        >
                          <div className={`w-full h-16 ${style.preview} rounded-lg mb-2`}></div>
                          <div className="text-white text-sm font-medium text-center">{style.name}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.button
                    onClick={handleGenerate}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-5 h-5 mr-2" />
                        Generate Image
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
              
              {/* Generated Image Preview */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Generated Image</h3>
                <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/30 h-80 flex items-center justify-center">
                  <AnimatePresence>
                    {isGenerating ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="text-center"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                          <Wand2 className="w-8 h-8 text-white" />
                        </motion.div>
                        <p className="text-gray-400">Creating your image...</p>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full h-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-xl border-2 border-dashed border-gray-600 flex items-center justify-center"
                      >
                        <div className="text-center">
                          <Image className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                          <p className="text-gray-500">Your generated image will appear here</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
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
              Recent Generations
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Examples of AI-generated images for various business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {generatedImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-pink-500/50 transition-all duration-500"
              >
                <div className="h-48 bg-gradient-to-br from-pink-500/30 to-purple-500/30 relative overflow-hidden">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{ 
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-600 opacity-60"
                  ></motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image className="w-12 h-12 text-white/80" />
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-white font-medium mb-2">{image.prompt}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-pink-400 text-sm">{image.style}</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors"
                    >
                      <Download className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-pink-400 mr-2" />
              <span className="text-pink-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Create Stunning Visuals Instantly
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Be the first to access ultra-realistic AI image generation for your content
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition-all transform hover:shadow-2xl"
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

export default ImageGenerationPage;