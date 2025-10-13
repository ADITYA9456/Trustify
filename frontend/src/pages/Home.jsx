import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    { 
      icon: '🎯', 
      title: 'Discover Stores', 
      desc: 'Find top-rated stores with authentic reviews from real customers', 
      color: 'from-blue-500 via-indigo-500 to-purple-600',
      bgGlow: 'from-blue-500/10 to-purple-500/10',
      iconBg: 'from-blue-400 to-indigo-500'
    },
    { 
      icon: '⭐', 
      title: 'Rate & Review', 
      desc: 'Share your experiences and help the community make better choices', 
      color: 'from-pink-500 via-rose-500 to-red-500',
      bgGlow: 'from-pink-500/10 to-red-500/10',
      iconBg: 'from-pink-400 to-rose-500'
    },
    { 
      icon: '📊', 
      title: 'Business Analytics', 
      desc: 'Get powerful insights and data-driven recommendations to grow', 
      color: 'from-cyan-500 via-teal-500 to-emerald-500',
      bgGlow: 'from-cyan-500/10 to-emerald-500/10',
      iconBg: 'from-cyan-400 to-teal-500'
    },
    { 
      icon: '🔒', 
      title: 'Secure Platform', 
      desc: 'Enterprise-grade security with end-to-end encryption', 
      color: 'from-amber-500 via-orange-500 to-yellow-500',
      bgGlow: 'from-amber-500/10 to-yellow-500/10',
      iconBg: 'from-amber-400 to-orange-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900 text-white relative overflow-hidden">
      {/* Enhanced Animated Background with Better Colors */}
      <div className="absolute inset-0">
        {/* Primary Large Orbs with Better Colors */}
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/40 to-indigo-600/40 rounded-full mix-blend-screen filter blur-3xl"
        />
        <div
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/35 to-pink-600/35 rounded-full mix-blend-screen filter blur-3xl"
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-gradient-to-br from-cyan-500/30 to-teal-600/30 rounded-full mix-blend-screen filter blur-3xl"
        />
      </div>

      {/* Subtle Dot Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.03)_1px,_transparent_0)] bg-[size:40px_40px]"></div>
      
      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-slate-950/40"></div>

      {/* Hero Section - Enhanced */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20 pt-32">
        <div 
          className="max-w-6xl mx-auto text-center"
        >
          {/* Premium Trust Badge */}
          <div className="mb-10">
            <div 
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-pink-500/20 backdrop-blur-xl rounded-full border border-white/30 shadow-2xl"
            >
              <div 
                className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg shadow-green-500/50"
              />
              <span className="text-sm font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                🏆 Trusted by 10,000+ Users Worldwide
              </span>
            </div>
          </div>

          {/* Premium Heading with Better Colors */}
          <h1
            className="text-7xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight"
            style={{ textShadow: '0 0 80px rgba(59,130,246,0.3)' }}
          >
            <span
              className="inline-block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl"
              style={{ backgroundSize: '200% auto' }}
            >
              Store Ratings
            </span>
            <br />
            <span 
              className="inline-block bg-gradient-to-r from-white via-gray-100 to-slate-100 bg-clip-text text-transparent"
            >
              Made Simple
            </span>
          </h1>

          {/* Enhanced Subtitle */}
          <p
            className="text-xl md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed"
          >
            Empowering customers with{' '}
            <span 
              className="relative inline-block font-bold text-blue-400"
            >
              <span
                className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-cyan-400/30 blur-xl"
              />
              <span className="relative drop-shadow-[0_0_12px_rgba(96,165,250,1)]">authentic reviews</span>
            </span>{' '}
            and helping businesses build{' '}
            <span className="font-bold text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,1)]">trust</span>
          </p>

          {/* Enhanced CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-5 mb-16 justify-center"
          >
            <Link to="/signup">
              <button
                className="group relative px-12 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl font-bold text-lg shadow-2xl overflow-hidden"
              >
                <div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                />
                <span className="relative z-10 flex items-center gap-3">
                  <span className="text-xl">✨</span>
                  Get Started Free
                  <span
                    className="text-xl"
                  >
                    →
                  </span>
                </span>
              </button>
            </Link>
            <Link to="/login">
              <button
                className="px-12 py-5 bg-slate-800/30 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl font-bold text-lg shadow-2xl hover:text-blue-300 transition-colors"
              >
                Sign In
              </button>
            </Link>
          </div>

          {/* Enhanced Stats Cards */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {[
              { value: '10,000+', label: 'Users', icon: '👥', gradient: 'from-blue-500 via-indigo-500 to-purple-500', glowColor: 'rgba(99,102,241,0.4)' },
              { value: '5,000+', label: 'Stores', icon: '🏪', gradient: 'from-pink-500 via-rose-500 to-red-500', glowColor: 'rgba(236,72,153,0.4)' },
              { value: '50,000+', label: 'Reviews', icon: '⭐', gradient: 'from-amber-400 via-yellow-500 to-orange-500', glowColor: 'rgba(251,191,36,0.4)' },
              { value: '4.8/5', label: 'Rating', icon: '💎', gradient: 'from-cyan-400 via-teal-500 to-emerald-500', glowColor: 'rgba(20,184,166,0.4)' }
            ].map((stat, i) => (
              <div
                key={stat.label}
                
                className="group p-7 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-300`}
                />
                <div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl"
                />
                <div className="relative z-10">
                  <div 
                    className="text-5xl mb-4"
                  >
                    {stat.icon}
                  </div>
                  <div
                    className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-3`}
                    style={{ textShadow: `0 0 30px ${stat.glowColor}` }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-300 font-semibold uppercase tracking-wider">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className="text-center mb-16"
          >
            <h2 
              className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent"
            >
              Why Choose Us?
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
              Everything you need for <span className="text-blue-400 font-bold">authentic ratings</span> and <span className="text-cyan-400 font-bold">powerful insights</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group relative p-8 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
              >
                {/* Background glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                
                {/* Icon background glow */}
                <div
                  className={`absolute top-8 left-8 w-24 h-24 bg-gradient-to-br ${feature.iconBg} rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div 
                    className="text-7xl mb-6 inline-block filter drop-shadow-lg"
                  >
                    {feature.icon}
                  </div>

                  <h3 className={`text-2xl md:text-3xl font-black mb-4 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="relative z-10 py-24 px-6">
        <div
          className="max-w-4xl mx-auto text-center"
        >
          <div
            className="relative bg-gradient-to-br from-violet-600/20 via-fuchsia-600/20 to-pink-600/20 backdrop-blur-2xl rounded-[2.5rem] p-16 border border-white/30 overflow-hidden shadow-2xl"
          >
            {/* Enhanced animated gradient background */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-violet-600/15 via-fuchsia-600/15 to-pink-600/15"
              style={{ backgroundSize: '200% 200%' }}
            />
            
            {/* Radial glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 
                className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-fuchsia-100 to-cyan-100 bg-clip-text text-transparent"
              >
                Ready to Start?
              </h2>

              <p 
                className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
              >
                Join <span className="font-bold text-fuchsia-400">thousands</span> who trust us for authentic reviews and powerful insights
              </p>

              <Link to="/signup">
                <button
                  className="relative px-14 py-6 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-2xl font-black text-xl shadow-2xl overflow-hidden group"
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 via-rose-600 to-violet-600"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                  />
                  <span className="relative z-10 flex items-center gap-3 justify-center">
                    <span className="text-2xl">🚀</span>
                    Create Free Account
                    <span
                      className="text-2xl"
                    >
                      →
                    </span>
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer - Matching Login/Signup Style */}
      <footer 
        className="relative z-10 mt-20"
      >
        <div className="relative overflow-hidden">
          {/* Footer Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/80 to-transparent backdrop-blur-xl"></div>
          
          {/* Animated Bottom Glow */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-blue-500/20 via-purple-500/10 to-transparent blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-6 py-12">
            {/* Trust Badge */}
            <div 
              className="flex justify-center mb-8"
            >
              <div className="px-6 py-2.5 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-full border border-slate-700/50 shadow-xl">
                <p className="text-sm font-semibold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
                  <span className="text-green-400">🔐</span>
                  Your data is secure and encrypted
                </p>
              </div>
            </div>

            {/* Footer Content */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800/60">
              {/* Left: Logo & Copyright */}
              <div 
                className="flex items-center gap-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div>
                    <span className="font-black text-white text-base bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">StoreRating</span>
                    <p className="text-[10px] text-gray-500 font-medium">Trusted Reviews Platform</p>
                  </div>
                </div>
              </div>

              {/* Center: Trust Badges */}
              <div 
                className="flex items-center gap-6"
              >
                <div 
                  className="flex items-center gap-2 text-xs text-gray-400"
                >
                  <span className="text-green-400 text-base">✓</span>
                  <span className="font-semibold">Secure Platform</span>
                </div>
                <div 
                  className="flex items-center gap-2 text-xs text-gray-400"
                >
                  <span className="text-blue-400 text-base">⚡</span>
                  <span className="font-semibold">Fast & Reliable</span>
                </div>
                <div 
                  className="flex items-center gap-2 text-xs text-gray-400"
                >
                  <span className="text-purple-400 text-base">🌟</span>
                  <span className="font-semibold">Trusted by 10K+</span>
                </div>
              </div>

              {/* Right: Links */}
              <div 
                className="flex items-center gap-4 text-xs"
              >
                <Link to="/" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-semibold">
                  Home
                </Link>
                <span className="text-gray-700">|</span>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-semibold">
                  Privacy
                </a>
                <span className="text-gray-700">|</span>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-semibold">
                  Terms
                </a>
                <span className="text-gray-700">|</span>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-semibold">
                  Contact
                </a>
              </div>
            </div>

            {/* Bottom Copyright */}
            <div 
              className="pt-6 text-center"
            >
              <p className="text-xs text-gray-500 font-medium">
                © 2025 StoreRating. All rights reserved. Built with ❤️ using React & Node.js
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

