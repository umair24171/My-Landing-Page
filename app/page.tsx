'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Code, Smartphone, Globe, Zap, Calendar, MessageCircle, ExternalLink, Star } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header/Nav */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-lg border-b border-purple-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Code className="h-8 w-8 text-purple-400" />
              <span className="ml-2 text-xl font-bold text-white">Dev.Umair</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-300 hover:text-purple-400 transition">Services</a>
              <a href="#portfolio" className="text-gray-300 hover:text-purple-400 transition">Portfolio</a>
              <a href="#pricing" className="text-gray-300 hover:text-purple-400 transition">Pricing</a>
            </div>
            <a href="#contact" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4">
            <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold border border-purple-500/30">
              ⚡ 15+ Apps Live on App Stores
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Turn Your Idea Into a
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text"> Live Mobile App</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Full-stack Flutter development with proven track record. From concept to App Store in 30-60 days. No agencies, no middlemen—just quality code and real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#contact" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition inline-flex items-center justify-center">
              Book Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#portfolio" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/20 transition inline-flex items-center justify-center">
              View Live Apps <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </div>

          {/* Social Proof Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-purple-400 mb-2">15+</div>
              <div className="text-gray-300 text-sm">Apps Launched</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-purple-400 mb-2">10K+</div>
              <div className="text-gray-300 text-sm">Active Users</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-gray-300 text-sm">Success Rate</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-purple-400 mb-2">5★</div>
              <div className="text-gray-300 text-sm">Fiverr Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What I Build For You</h2>
            <p className="text-xl text-gray-300">Complete mobile solutions from idea to production</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition">
              <Smartphone className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Mobile Apps</h3>
              <p className="text-gray-300 mb-4">Cross-platform Flutter apps for iOS & Android with beautiful UI and smooth performance</p>
              <ul className="space-y-2">
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  Native performance
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  App Store deployment
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  Push notifications & real-time features
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition">
              <Globe className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Backend & Admin</h3>
              <p className="text-gray-300 mb-4">Scalable Node.js backends with Next.js admin panels for complete control</p>
              <ul className="space-y-2">
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  REST APIs & databases
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  Custom admin dashboards
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  User management & analytics
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition">
              <Zap className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">AI Integration</h3>
              <p className="text-gray-300 mb-4">Cutting-edge AI features powered by OpenAI & custom ML models</p>
              <ul className="space-y-2">
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  ChatGPT integration
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  AI chatbots & assistants
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  Personalized recommendations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Live Apps in Production</h2>
            <p className="text-xl text-gray-300">Real apps, real users, real results—not just demos</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Muslifie */}
            <div className="group bg-gradient-to-br from-purple-500/5 to-pink-500/5 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/40 transition">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">Muslifie</h3>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">LIVE</span>
                </div>
                <p className="text-gray-300 mb-6">Muslim travel marketplace connecting travelers with verified local guides. Complete booking system with Stripe payments, real-time chat, and 70+ language support.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Flutter</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Next.js</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Node.js</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Stripe</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://apps.apple.com/us/app/muslifie/id6749224199" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> App Store
                  </a>
                  <a href="https://play.google.com/store/apps/details?id=com.app.muslifie&hl=en" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> Play Store
                  </a>
                  <a href="https://www.muslifie.com/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> Website
                  </a>
                </div>
              </div>
            </div>

            {/* MyAiPal */}
            <div className="group bg-gradient-to-br from-purple-500/5 to-pink-500/5 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/40 transition">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">MyAiPal</h3>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">LIVE</span>
                </div>
                <p className="text-gray-300 mb-6">AI-powered wellness companion with mental health support, journaling, and personalized guidance. Features subscription system with RevenueCat integration.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Flutter</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">OpenAI</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Firebase</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">RevenueCat</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://apps.apple.com/us/app/myaipal/id6753610068" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> App Store
                  </a>
                  <a href="https://play.google.com/store/apps/details?id=com.app.myaipal&hl=en" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> Play Store
                  </a>
                </div>
              </div>
            </div>

            {/* FarahGPT */}
            <div className="group bg-gradient-to-br from-purple-500/5 to-pink-500/5 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/40 transition">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">FarahGPT</h3>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">LIVE</span>
                </div>
                <p className="text-gray-300 mb-6">AI education platform with 7 AI personalities, habit tracking system, and personalized learning. Serving 2,100+ active users with premium subscriptions.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Flutter</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">AI/ML</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Firebase</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Stripe</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://apps.apple.com/pk/app/farahgpt/id6746275409" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> App Store
                  </a>
                  <a href="https://play.google.com/store/apps/details?id=com.app.farahgpt" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> Play Store
                  </a>
                </div>
              </div>
            </div>

            {/* Voisbe */}
            <div className="group bg-gradient-to-br from-purple-500/5 to-pink-500/5 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/40 transition">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">Voisbe</h3>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">LIVE</span>
                </div>
                <p className="text-gray-300 mb-6">Voice-first social network with audio posts, voice comments, and rich media backgrounds. Instagram-style experience built entirely around voice interaction.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Flutter</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Firebase</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Node.js</span>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">Audio Processing</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://apps.apple.com/us/app/voisbe/id6702029635" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> App Store
                  </a>
                  <a href="https://play.google.com/store/search?q=Voisbe&c=apps&hl=en" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-1" /> Play Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Simple Process, Powerful Results</h2>
            <p className="text-xl text-gray-300">From first call to App Store in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/50">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">1. Free Consultation</h3>
              <p className="text-gray-300">15-30 min call to understand your vision, requirements, and timeline</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/50">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">2. Detailed Proposal</h3>
              <p className="text-gray-300">Custom quote with timeline, milestones, and deliverables within 24 hours</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/50">
                <Code className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">3. Build & Iterate</h3>
              <p className="text-gray-300">Weekly updates, demos, and revisions. You're involved every step</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/50">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">4. Launch & Support</h3>
              <p className="text-gray-300">App Store deployment, testing, and ongoing support included</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-300">No hidden fees. No surprises. Just honest pricing.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-purple-500/20 p-8 hover:border-purple-500/40 transition">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
                <div className="text-5xl font-bold text-white mb-2">$3,000</div>
                <p className="text-gray-400">Perfect for MVPs</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Simple mobile app (10-12 screens)
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Firebase backend integration
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  iOS + Android deployment
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  30 days delivery
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  1 month bug support
                </li>
              </ul>
              <a href="#contact" className="block text-center bg-white/10 border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition">
                Get Started
              </a>
            </div>

            {/* Standard - POPULAR */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 relative transform md:scale-105 shadow-2xl shadow-purple-500/50">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                <div className="text-5xl font-bold text-white mb-2">$6,000</div>
                <p className="text-purple-100">For growing businesses</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  Complex app (20+ screens)
                </li>
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  Custom Node.js backend
                </li>
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  Next.js admin panel
                </li>
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  Payment integration (Stripe)
                </li>
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  45 days delivery
                </li>
                <li className="flex items-start text-white">
                  <CheckCircle className="h-5 w-5 text-green-300 mr-3 flex-shrink-0 mt-0.5" />
                  3 months support
                </li>
              </ul>
              <a href="#contact" className="block text-center bg-white text-purple-600 px-6 py-3 rounded-full font-bold hover:shadow-lg transition">
                Get Started
              </a>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-purple-500/20 p-8 hover:border-purple-500/40 transition">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                <div className="text-5xl font-bold text-white mb-2">$12,000</div>
                <p className="text-gray-400">Full-scale platforms</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Marketplace/booking platform
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Advanced features (chat, AI, etc)
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Full admin dashboard
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  Multi-language support
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  60 days delivery
                </li>
                <li className="flex items-start text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                  6 months support
                </li>
              </ul>
              <a href="#contact" className="block text-center bg-white/10 border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition">
                Get Started
              </a>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-300 text-lg">💳 Payment: 50% upfront, 50% on delivery • All prices in USD</p>
          </div>
        </div>
      </section>

      {/* Testimonials/Trust */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Trusted by Businesses Worldwide</h2>
            <p className="text-xl text-gray-300">See what makes us different</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-300 mb-4">Umair delivered our marketplace app ahead of schedule. The quality of code and attention to detail exceeded our expectations. Highly recommended!</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">M</div>
                <div>
                  <div className="text-white font-semibold">Muhammad A.</div>
                  <div className="text-gray-400 text-sm">Startup Founder</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-300 mb-4">Professional, responsive, and delivered exactly what we needed. The AI integration was seamless and our users love it!</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">S</div>
                <div>
                  <div className="text-white font-semibold">Sarah K.</div>
                  <div className="text-gray-400 text-sm">Product Manager</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-300 mb-4">From concept to App Store in just 6 weeks. Umair's expertise in Flutter and backend development saved us months of work. Worth every penny!</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">A</div>
                <div>
                  <div className="text-white font-semibold">Ahmed R.</div>
                  <div className="text-gray-400 text-sm">Business Owner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-12 text-center shadow-2xl shadow-purple-500/50">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Build Your App?</h2>
            <p className="text-xl text-purple-100 mb-8">Book a free 15-minute consultation. No commitment required.</p>
            
            {submitted ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30">
                <CheckCircle className="h-16 w-16 text-green-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Thanks! I'll Contact You Soon</h3>
                <p className="text-purple-100">Expect a response within 24 hours via WhatsApp or email.</p>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-white/50"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-white/50"
                  />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="WhatsApp Number (Optional)"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-white/50 mb-4"
                />
                <textarea
                  name="message"
                  placeholder="Tell me about your app idea (optional)"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-white/50 mb-6"
                />
                <button
                  onClick={handleSubmit}
                  className="w-full bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition flex items-center justify-center"
                >
                  Book Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <p className="text-purple-100 text-sm mt-4">⚡ Average response time: Under 2 hours</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900/80 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Code className="h-8 w-8 text-purple-400" />
                <span className="ml-2 text-xl font-bold text-white">Dev.Umair</span>
              </div>
              <p className="text-gray-400">Full-stack Flutter development with 15+ apps in production. Turning ideas into reality.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-400 hover:text-purple-400 transition">Services</a></li>
                <li><a href="#portfolio" className="text-gray-400 hover:text-purple-400 transition">Portfolio</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-purple-400 transition">Pricing</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-purple-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 umairbilal207@gmail.com</li>
                <li>💼 <a href="https://www.linkedin.com/in/umair-bilal-/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">LinkedIn</a></li>
                <li>💻 <a href="https://github.com/umair24171" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-400 pt-8 border-t border-purple-500/20">
            <p>© 2025 Dev.Umair. All rights reserved. Built with ❤️ using Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}