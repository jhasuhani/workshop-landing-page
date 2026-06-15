'use client';

import { motion } from 'framer-motion';

const outcomes = [
  {
    emoji: '🤖',
    title: 'Introduction to AI & Machine Learning',
    description:
      'Understand how machines learn, recognize patterns, and make intelligent decisions through fun experiments.',
  },
  {
    emoji: '🔧',
    title: 'Build & Program Robots',
    description:
      'Get hands-on experience with robotic simulations, sensors, and motors to build your own creations.',
  },
  {
    emoji: '🐍',
    title: 'Python Programming Basics',
    description:
      'Write real code in Python, one of the world\'s most popular programming languages, through mini projects.',
  },
  {
    emoji: '🧠',
    title: 'Design AI-Powered Projects',
    description:
      'Create smart models that can classify images, predict outcomes, and solve real-world problems.',
  },
  {
    emoji: '💡',
    title: 'Critical Thinking & Problem Solving',
    description:
      'Develop logical reasoning and computational thinking through exciting STEM challenges.',
  },
  {
    emoji: '🤝',
    title: 'Team-Based STEM Challenges',
    description:
      'Collaborate with peers on group projects that simulate real engineering and research scenarios.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function LearningOutcomes() {
  return (
    <section
      id="outcomes"
      className="py-20 md:py-28 bg-gradient-to-b from-workshop-bg to-white relative"
    >
      {/* Decorative blob */}
      <div className="blob-purple absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-workshop-purple font-semibold uppercase tracking-widest text-sm mb-3">
            Curriculum
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mb-4">
            What Your Child Will Learn
          </h2>
          <p className="text-workshop-text-light max-w-2xl mx-auto text-base md:text-lg">
            Our hands-on curriculum covers cutting-edge topics in AI, robotics,
            and programming
          </p>
        </div>

        {/* Outcome Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {outcomes.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 card-hover shadow-sm border border-gray-100 relative"
            >
              {/* Number badge */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-workshop-orange to-workshop-purple text-white text-sm font-bold flex items-center justify-center shadow-md">
                {idx + 1}
              </div>

              <div className="text-4xl mb-4">{item.emoji}</div>
              <h3 className="font-heading font-semibold text-lg text-workshop-text mb-2">
                {item.title}
              </h3>
              <p className="text-workshop-text-light text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
