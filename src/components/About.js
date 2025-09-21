import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaDownload, FaCode, FaBrain, FaCloud, FaDatabase } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const interests = [
    { icon: FaCode, title: "Full-Stack Development", description: "Building end-to-end applications" },
    { icon: FaBrain, title: "AI & Machine Learning", description: "Creating intelligent solutions" },
    { icon: FaCloud, title: "Cloud Computing", description: "AWS Cloud Practitioner certified" },
    { icon: FaDatabase, title: "Data Analytics", description: "Power BI and data visualization" }
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  I'm a passionate <strong className="text-primary-600 dark:text-primary-400">BCA Graduate (2021-2024)</strong> preparing to pursue 
                  <strong className="text-primary-600 dark:text-primary-400"> Masters of Computer Application</strong> with 
                  <strong className="text-primary-600 dark:text-primary-400"> AI & ML specialization (2025-2026)</strong>. 
                  As an ex-TCS System Engineer with expertise in enterprise backup solutions (Commvault & NetBackup) now working at <strong className="text-primary-600 dark:text-primary-400">Ambinix Ventures Pvt Ltd</strong>, 
                  I bring a unique blend of infrastructure experience and cutting-edge development skills.
                </p>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  My journey in technology is driven by a deep fascination with 
                  <strong className="text-primary-600 dark:text-primary-400"> artificial intelligence</strong> and its potential to 
                  transform how we solve complex problems. I specialize in building intelligent applications, 
                  leveraging cutting-edge AI tools, and developing AI agents that make a real difference in the world.
                </p>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  With expertise spanning from <strong className="text-primary-600 dark:text-primary-400">Java and Python programming</strong> 
                  to <strong className="text-primary-600 dark:text-primary-400">cloud computing and data analytics</strong>, 
                  I create comprehensive full-stack solutions that bridge the gap between traditional software development 
                  and the future of intelligent computing.
                </p>
              </div>

              {/* Download Resume Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pt-4"
              >
                <button className="btn-primary flex items-center gap-3">
                  <FaDownload className="w-5 h-5" />
                  Download Resume
                </button>
              </motion.div>
            </motion.div>

            {/* Right Column - Interests Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-dark-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-dark-600"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <interest.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {interest.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {interest.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "2+", label: "Years Experience" },
              { number: "10+", label: "Projects Completed" },
              { number: "5+", label: "Technologies Mastered" },
              { number: "1", label: "AWS Certification" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white dark:bg-dark-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-dark-600"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
