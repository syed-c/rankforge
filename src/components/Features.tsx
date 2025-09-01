import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Settings, 
  Layout, 
  ExternalLink, 
  Globe, 
  FileText, 
  Rss, 
  Image, 
  TrendingUp, 
  Plus 
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: FileText,
      title: "Content Analysis",
      description: "Deep content analysis with actionable optimization recommendations",
      link: "/content-analysis"
    },
    {
      icon: Settings,
      title: "Technical Analysis", 
      description: "Complete technical SEO audit including site speed, mobile-friendliness, and more",
      link: "/technical-analysis"
    },
    {
      icon: Layout,
      title: "Structure Analysis",
      description: "Website architecture analysis for optimal crawling and indexing",
      link: "/structure-analysis"
    },
    {
      icon: ExternalLink,
      title: "Off-Page Analysis",
      description: "Backlink analysis and off-page SEO optimization strategies",
      link: "/off-page-analysis"
    },
    {
      icon: Globe,
      title: "Website Builder",
      description: "Build complete SEO-ready websites from scratch using just your business description",
      link: "/website-builder"
    },
    {
      icon: TrendingUp,
      title: "SEO Content Generation",
      description: "AI-powered content that's 99.9% guaranteed to boost your rankings",
      link: "/content-generation"
    },
    {
      icon: Rss,
      title: "Auto Blog Generation",
      description: "Automated SEO-ready blog creation and posting for WordPress and custom sites",
      link: "/blog-generation"
    },
    {
      icon: Image,
      title: "Ultra Realistic Images",
      description: "AI-generated high-quality images perfectly tailored for your content",
      link: "/image-generation"
    },
    {
      icon: Search,
      title: "Live Keyword Research",
      description: "Real-time internet keyword research specific to your business niche",
      link: "/keyword-research"
    },
    {
      icon: Plus,
      title: "More Coming Soon",
      description: "Continuously expanding features to keep you ahead of the competition",
      link: "/coming-soon"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="text-white">for SEO Domination</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Complete SEO analysis, optimization, and automation in one powerful platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              to={feature.link}
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              {/* 3D Icon Container */}
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300 transform group-hover:rotate-6 group-hover:scale-110">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute inset-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
              </div>

              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;