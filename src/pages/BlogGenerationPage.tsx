import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rss, Calendar, Edit, Zap, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import Navigation from '../components/Navigation';

const BlogGenerationPage = () => {
  const [selectedFrequency, setSelectedFrequency] = useState('weekly');
  
  const frequencies = [
    { id: 'daily', label: 'Daily', posts: '7 posts/week', price: 'Business Plan' },
    { id: 'weekly', label: 'Weekly', posts: '2 posts/week', price: 'Startup Plan' },
    { id: 'monthly', label: 'Monthly', posts: '4 posts/month', price: 'Custom' }
  ];

  const blogFeatures = [
    {
      title: "Auto Publishing",
      description: "Seamlessly publish to WordPress and custom websites",
      icon: Zap,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "SEO Optimization",
      description: "Every blog post optimized for search engines",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Content Calendar",
      description: "Automated scheduling based on your business goals",
      icon: Calendar,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Custom Branding",
      description: "Maintains your brand voice and style consistently",
      icon: Edit,
      color: "from-orange-500 to-red-500"
    }
  ];

  const samplePosts = [
    {
      title: "10 SEO Strategies That Actually Work in 2025",
      excerpt: "Discover the latest SEO techniques that are driving real results...",
      readTime: "5 min read",
      status: "published"
    },
    {
      title: "How AI is Revolutionizing Content Marketing",
      excerpt: "Explore how artificial intelligence is transforming the way...",
      readTime: "7 min read",
      status: "scheduled"
    },
    {
      title: "The Complete Guide to Technical SEO",
      excerpt: "Master technical SEO with this comprehensive guide covering...",
      readTime: "12 min read",
      status: "draft"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 mb-8">
              <Rss className="w-4 h-4 text-green-400 mr-2" />
              <span className="text-green-300 text-sm font-medium">Auto Blog Generation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent">
                Automated Blog
              </span>
              <br />
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Content Creation
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Never run out of content again. Our AI creates and publishes SEO-optimized blog posts 
              automatically, keeping your audience engaged and your rankings climbing.
            </p>
          </motion.div>

          {/* Blog Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Publishing Schedule */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Publishing Schedule</h3>
                <div className="space-y-3">
                  {frequencies.map((freq) => (
                    <motion.div
                      key={freq.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedFrequency(freq.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedFrequency === freq.id
                          ? 'bg-green-500/20 border-green-500/50'
                          : 'bg-gray-800/50 border-gray-700/30 hover:border-green-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white font-medium">{freq.label}</div>
                          <div className="text-gray-400 text-sm">{freq.posts}</div>
                        </div>
                        <div className="text-green-400 font-medium">{freq.price}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Recent Posts */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Recent Posts</h3>
                <div className="space-y-4">
                  {samplePosts.map((post, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                      className="p-4 bg-gray-800/50 rounded-xl border border-gray-700/30"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-white font-medium text-sm leading-tight">{post.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          post.status === 'published' ? 'bg-emerald-500/20 text-emerald-400' :
                          post.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {post.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mb-2">{post.excerpt}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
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
              Automated Blog Features
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need for a successful automated blogging strategy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {blogFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="group bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-green-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.description}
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 mb-8">
              <AlertTriangle className="w-4 h-4 text-green-400 mr-2" />
              <span className="text-green-300 text-sm font-medium">Coming Soon</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Never Run Out of Content Again
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Be the first to experience fully automated, SEO-optimized blog generation
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition-all transform hover:shadow-2xl"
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

export default BlogGenerationPage;