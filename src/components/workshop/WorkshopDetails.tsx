'use client';

import { motion } from 'framer-motion';
import { Users, Clock, Monitor, IndianRupee, Calendar } from 'lucide-react';

const details = [
  {
    icon: Users,
    label: 'Age Group',
    value: '8–14 Years',
    color: 'bg-workshop-orange/10',
    iconColor: 'text-workshop-orange',
    border: 'border-l-workshop-orange',
  },
  {
    icon: Clock,
    label: 'Duration',
    value: '4 Weeks',
    color: 'bg-workshop-purple/10',
    iconColor: 'text-workshop-purple',
    border: 'border-l-workshop-purple',
  },
  {
    icon: Monitor,
    label: 'Mode',
    value: 'Online (Live)',
    color: 'bg-workshop-teal/10',
    iconColor: 'text-workshop-teal',
    border: 'border-l-workshop-teal',
  },
  {
    icon: IndianRupee,
    label: 'Fee',
    value: '₹2,999',
    color: 'bg-amber-100',
    iconColor: 'text-amber-500',
    border: 'border-l-amber-400',
  },
  {
    icon: Calendar,
    label: 'Start Date',
    value: '15 July 2026',
    color: 'bg-workshop-blue/10',
    iconColor: 'text-workshop-blue',
    border: 'border-l-workshop-blue',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-20 md:py-28 relative">
      {/* Decorative blob */}
      <div className="blob-orange absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-workshop-orange font-semibold uppercase tracking-widest text-sm mb-3">
            Workshop Info
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mb-4">
            Workshop Details
          </h2>
          <p className="text-workshop-text-light max-w-xl mx-auto text-base md:text-lg">
            Everything you need to know about this exciting summer workshop
          </p>
        </div>

        {/* Detail Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {details.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`bg-white rounded-2xl p-6 card-hover shadow-sm border border-gray-100 border-l-4 ${item.border} ${
                  idx >= 3 ? 'sm:col-span-1 lg:col-span-1' : ''
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center`}
                >
                  <Icon className={`w-7 h-7 ${item.iconColor}`} />
                </div>
                <p className="text-workshop-text-light text-sm font-medium mt-4 mb-1">
                  {item.label}
                </p>
                <p className="text-workshop-text text-xl font-heading font-bold">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
