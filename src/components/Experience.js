import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaBuilding, FaCode, FaCloud, FaDatabase, FaServer, FaExternalLinkAlt } from 'react-icons/fa';

const Experience = () => {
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const experiences = [
    {
      company: "Ambinix Ventures Pvt Ltd",
      position: "Software Developer & Trainee",
      type: "Current Position",
      duration: "Sep 2025 - Present",
      location: "India",
      description: "Working as both a Software Developer and Trainee, developing innovative software solutions while continuously learning and growing in a dynamic startup environment.",
      responsibilities: [
        "Building scalable web applications using modern technologies",
        "Implementing AI-powered features and machine learning models",
        "Learning and applying new technologies and frameworks",
        "Collaborating with cross-functional teams on product development",
        "Participating in training programs and skill development",
        "Optimizing application performance and user experience"
      ],
      technologies: ["Java", "Python", "React", "Spring Boot", "AWS", "SQL"],
      icon: FaBuilding,
      color: "from-blue-500 to-cyan-500",
      current: true
    },
    {
      company: "Tata Consultancy Services (TCS)",
      position: "System Engineer",
      type: "Previous Experience",
      duration: "Mar 2025 - Aug 2025",
      location: "India",
      description: "Worked as a System Engineer specializing in enterprise backup and data protection solutions, managing critical infrastructure for client environments.",
      responsibilities: [
        "Managed and maintained Commvault backup infrastructure for enterprise clients",
        "Configured and administered NetBackup systems for data protection",
        "Troubleshot backup failures and optimized backup performance",
        "Collaborated with cross-functional teams on infrastructure projects",
        "Provided technical support and documentation for backup solutions"
      ],
      technologies: ["Commvault", "NetBackup", "Linux", "Windows Server", "SQL", "Shell Scripting"],
      icon: FaBriefcase,
      color: "from-purple-500 to-pink-500",
      current: false
    }
  ];

  const getTechIcon = (tech) => {
    const iconMap = {
      'Java': FaCode,
      'Python': FaCode,
      'AWS': FaCloud,
      'SQL': FaDatabase,
      'React': FaCode,
      'Spring Boot': FaCode,
      'Hibernate': FaCode,
      'Git': FaCode,
      'Agile': FaCode,
      'Commvault': FaDatabase,
      'NetBackup': FaDatabase,
      'Linux': FaServer,
      'Windows Server': FaServer,
      'Shell Scripting': FaCode
    };
    return iconMap[tech] || FaCode;
  };

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-dark-800">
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
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full mb-4"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Building solutions and driving innovation in the tech industry
            </p>
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`bg-white dark:bg-dark-700 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-dark-600 ${
                  exp.current ? 'ring-2 ring-primary-200 dark:ring-primary-800' : ''
                }`}
              >
                <div className="p-8">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                      <div className={`w-16 h-16 bg-gradient-to-r ${exp.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <exp.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.position}
                        </h3>
                        <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-2">
                          {exp.company}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center">
                            <FaCalendarAlt className="w-4 h-4 mr-2" />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <FaMapMarkerAlt className="w-4 h-4 mr-2" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium mb-2 ${
                        exp.current 
                          ? 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                      }`}>
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Key Responsibilities:
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-gray-600 dark:text-gray-300">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {exp.technologies.map((tech, idx) => {
                        const TechIcon = getTechIcon(tech);
                        return (
                          <span
                            key={idx}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-dark-600 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors duration-300"
                          >
                            <TechIcon className="w-4 h-4" />
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Career Highlights */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-dark-800 dark:to-dark-700 rounded-2xl p-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Career Highlights
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">2+</div>
                  <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">2</div>
                  <div className="text-gray-600 dark:text-gray-400">Companies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                  <div className="text-gray-600 dark:text-gray-400">Technologies</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
