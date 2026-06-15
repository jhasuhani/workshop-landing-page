'use client';

import CountdownTimer from './CountdownTimer';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen hero-gradient flex flex-col items-center justify-center text-white px-4 text-center">
      
      {/* Decorative Floating Circles (Simple CSS) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-40 h-40 bg-white rounded-full" />
        <div className="absolute top-40 right-16 w-28 h-28 bg-workshop-yellow rounded-full" />
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-white rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        
        {/* Age Badge */}
        <div className="mb-6">
          <span className="inline-block px-5 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium border border-white/30">
            👦 Ages 8–14 · Online · 4 Weeks
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          AI & Robotics <br />
          <span className="text-workshop-yellow">Summer Workshop</span>
        </h1>

        {/* Short Description */}
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
          Ignite your child&apos;s curiosity with hands-on AI and robotics projects. 
          A 4-week online adventure for young innovators.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#register"
            className="bg-white text-workshop-orange font-bold px-8 py-3.5 rounded-full hover:bg-opacity-90 shadow-md text-lg transition-all"
          >
            Enroll Now →
          </a>
          <a
            href="#details"
            className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 text-lg transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Live Countdown Timer Component */}
        <div className="mt-6">
          <p className="text-white/70 text-sm mb-3 uppercase tracking-wider">
            Workshop starts in
          </p>
          <CountdownTimer />
        </div>

      </div>
    </section>
  );
}