import React from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      originalPrice: null,
      icon: Star,
      description: "Perfect for testing our platform",
      features: [
        "3 Website Analysis (Technical + Content)",
        "3 Keyword Research Sessions",
        "Basic SEO Recommendations",
        "Email Support"
      ],
      buttonText: "Get Started Free",
      popular: false
    },
    {
      name: "Startup", 
      price: "$19",
      originalPrice: "$9",
      icon: Zap,
      description: "Ideal for growing businesses",
      features: [
        "10 Website Analysis (Technical + Content + Off-page)",
        "Build 1 Website from Scratch",
        "5 Website Changes per Month",
        "SEO Content Generation (10 prompts/month)",
        "Auto SEO Blogs (2 blogs/week)",
        "10 Keyword Research per Month",
        "Priority Support"
      ],
      buttonText: "Pre-book for $9",
      popular: true
    },
    {
      name: "Business",
      price: "$49", 
      originalPrice: "$29",
      icon: Crown,
      description: "Complete SEO automation suite",
      features: [
        "20+ Website Analyses",
        "Unlimited Keyword Research", 
        "3 Website Builds",
        "15 Changes per Website per Month",
        "Daily Blog Generation",
        "Content Generation (50 prompts/month)",
        "Image Creation (10 images/month)",
        "24/7 Premium Support",
        "Custom Integrations"
      ],
      buttonText: "Pre-book for $29",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Simple, </span>
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the perfect plan for your SEO needs. Pre-book now for exclusive early-bird pricing!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border transition-all duration-500 transform hover:scale-105 ${
                plan.popular 
                  ? 'border-purple-500/50 hover:border-purple-400/70 shadow-2xl shadow-purple-500/20' 
                  : 'border-gray-700/50 hover:border-gray-600/70'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-purple-500 to-blue-500' 
                    : 'bg-gradient-to-br from-gray-600 to-gray-700'
                }`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">{plan.originalPrice}</span>
                      <span className="text-sm text-emerald-400 font-semibold bg-emerald-400/20 px-2 py-1 rounded-md">
                        Pre-book
                      </span>
                    </>
                  )}
                  {plan.price !== "Free" && <span className="text-gray-400">/month</span>}
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 ${
                      plan.popular ? 'bg-purple-500' : 'bg-gray-600'
                    }`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-300 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className={`w-full py-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                plan.popular
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-2xl'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            Need more? Pay-as-you-go options available for additional services
          </p>
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30">
            <Check className="w-5 h-5 text-emerald-400 mr-2" />
            <span className="text-emerald-300 font-medium">30-day money-back guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;