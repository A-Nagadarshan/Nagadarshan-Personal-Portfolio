import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaJava, FaPython, FaReact, FaAws, FaDatabase, 
  FaCode, FaChartBar, FaBrain, FaCogs,
  FaServer, FaMobile, FaGitAlt, FaDocker
} from 'react-icons/fa';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90, icon: FaJava, color: "from-orange-500 to-red-500" },
        { name: "Python", level: 85, icon: FaPython, color: "from-blue-500 to-yellow-500" }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "Spring Boot", level: 85, icon: FaCode, color: "from-green-500 to-emerald-500" },
        { name: "Hibernate", level: 80, icon: FaDatabase, color: "from-purple-500 to-pink-500" },
        { name: "React", level: 75, icon: FaReact, color: "from-cyan-500 to-blue-500" },
        { name: "Servlets", level: 70, icon: FaServer, color: "from-gray-500 to-gray-600" }
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS Cloud", level: 80, icon: FaAws, color: "from-orange-500 to-yellow-500" },
        { name: "Docker", level: 70, icon: FaDocker, color: "from-blue-500 to-cyan-500" },
        { name: "Git", level: 85, icon: FaGitAlt, color: "from-red-500 to-orange-500" }
      ]
    },
    {
      title: "Data & Analytics",
      skills: [
        { name: "SQL", level: 90, icon: FaDatabase, color: "from-blue-500 to-indigo-500" },
        { name: "Power BI", level: 75, icon: FaChartBar, color: "from-yellow-500 to-orange-500" }
      ]
    },
    {
      title: "AI & Machine Learning",
      skills: [
        { name: "AI Tools", level: 85, icon: FaBrain, color: "from-purple-500 to-pink-500" },
        { name: "AI Agents", level: 80, icon: FaCogs, color: "from-cyan-500 to-blue-500" }
      ]
    },
    {
      title: "Frontend Technologies",
      skills: [
        { name: "Modern Frontend", level: 75, icon: FaMobile, color: "from-green-500 to-teal-500" },
        { name: "Responsive Design", level: 80, icon: FaCode, color: "from-pink-500 to-rose-500" }
      ]
    }
  ];

  const certifications = [
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2023",
      icon: FaAws,
      color: "from-orange-500 to-yellow-500"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full mb-4"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive toolkit for building intelligent, scalable solutions
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white dark:bg-dark-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-r ${skill.color} rounded-lg flex items-center justify-center`}>
                            <skill.icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-dark-600 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                          className={`h-2 bg-gradient-to-r ${skill.color} rounded-full`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              <span className="gradient-text">Certifications</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-800 dark:to-dark-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-dark-600"
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <cert.icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {cert.name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {cert.issuer}
                    </p>
                    <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                      {cert.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Summary */}
          <motion.div 
            variants={itemVariants}
            className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-dark-800 dark:to-dark-700 rounded-2xl p-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Why These Skills Matter
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
                My technical expertise spans from traditional software development to cutting-edge AI applications. 
                This diverse skill set allows me to create comprehensive solutions that bridge the gap between 
                conventional programming and the future of intelligent computing.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">Full-Stack</div>
                  <div className="text-gray-600 dark:text-gray-400">End-to-end development</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">AI-Powered</div>
                  <div className="text-gray-600 dark:text-gray-400">Intelligent solutions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">Cloud-Ready</div>
                  <div className="text-gray-600 dark:text-gray-400">Scalable architecture</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
