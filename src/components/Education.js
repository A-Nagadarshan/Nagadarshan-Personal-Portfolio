import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaAward } from 'react-icons/fa';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  const educationData = [
    {
      degree: "Masters of Computer Application",
      specialization: "AI & ML Specialization",
      status: "Upcoming",
      year: "2025 - 2026",
      description: "Advanced studies in Artificial Intelligence and Machine Learning, focusing on practical applications and real-world problem solving.",
      icon: FaGraduationCap,
      color: "from-primary-500 to-blue-500",
      current: false
    },
    {
      degree: "Bachelor of Computer Application",
      specialization: "Computer Applications",
      status: "Completed",
      year: "2021 - 2024",
      description: "Comprehensive foundation in computer science, programming, and software development principles.",
      icon: FaUniversity,
      color: "from-purple-500 to-pink-500",
      current: true
    }
  ];

  return (
    <section id="education" className="section-padding bg-white dark:bg-dark-900">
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
              My <span className="gradient-text">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full mb-4"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              From BCA graduate to upcoming MCA student - a journey of continuous learning and academic excellence
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500 hidden md:block"></div>

            <div className="space-y-12">
              {educationData.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start md:items-center"
                >
                  {/* Timeline Icon */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-white dark:bg-dark-800 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-dark-900">
                    <div className={`w-10 h-10 bg-gradient-to-r ${edu.color} rounded-full flex items-center justify-center`}>
                      <edu.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`ml-8 md:ml-12 flex-1 bg-white dark:bg-dark-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-200 dark:border-dark-700 ${
                      edu.current ? 'ring-2 ring-primary-200 dark:ring-primary-800' : ''
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-primary-600 dark:text-primary-400 font-semibold">
                          {edu.specialization}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          edu.current 
                            ? 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200' 
                            : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        }`}>
                          {edu.status}
                        </span>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <FaCalendarAlt className="w-4 h-4 mr-2" />
                          <span className="font-medium">{edu.year}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {edu.description}
                    </p>

                    {edu.current && (
                      <div className="mt-4 flex items-center text-primary-600 dark:text-primary-400">
                        <FaAward className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">Currently Active</span>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-dark-800 dark:to-dark-700 rounded-2xl p-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Continuous Learning Journey
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                My educational journey reflects my commitment to staying at the forefront of technology. 
                Having completed my BCA (2021-2024) and preparing for MCA with AI & ML specialization (2025-2026), 
                I continuously expand my knowledge to solve complex real-world challenges and drive innovation.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
