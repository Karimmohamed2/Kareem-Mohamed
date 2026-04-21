import { motion, useScroll, useTransform } from "motion/react";
import { Mail, Phone, Linkedin, ChevronDown, Code2, GraduationCap, Briefcase, MessageCircle, Github, ExternalLink, Smartphone, Layers, Zap, Palette, Database, GitBranch, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const skills = [
    { name: "Flutter", level: 95, color: "from-blue-500 to-cyan-500" },
    { name: "Dart", level: 90, color: "from-indigo-500 to-blue-500" },
    { name: "Firebase", level: 85, color: "from-orange-500 to-yellow-500" },
    { name: "REST APIs", level: 88, color: "from-green-500 to-emerald-500" },
    { name: "State Management", level: 92, color: "from-purple-500 to-pink-500" },
    { name: "UI/UX Design", level: 87, color: "from-pink-500 to-rose-500" }
  ];

  const tools = [
    { name: "Android Studio", icon: Code2 },
    { name: "VS Code", icon: Layers },
    { name: "Git & GitHub", icon: GitBranch },
    { name: "Postman", icon: Database },
    { name: "Figma", icon: Palette },
    { name: "Firebase Console", icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-900 dark:via-slate-900 dark:to-black transition-colors duration-500">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full opacity-20"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm z-50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
          >
            Kareem Ibrahim
          </motion.span>
          <div className="flex gap-4 items-center">
            {[
              { name: 'About', id: 'about', icon: Code2 },
              { name: 'Education', id: 'education', icon: GraduationCap },
              { name: 'Projects', id: 'projects', icon: Briefcase },
              { name: 'Skills', id: 'skills', icon: Zap },
              { name: 'Contact', id: 'contact', icon: MessageCircle }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-pink-100 hover:to-purple-100 dark:hover:from-pink-900 dark:hover:to-purple-900 transition-all text-gray-800 dark:text-gray-200"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </motion.button>
              );
            })}

            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-6 py-20">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              <motion.h1
                className="text-6xl md:text-7xl font-black mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.span
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  Kareem Ibrahim
                </motion.span>
              </motion.h1>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Flutter Developer
              </motion.span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              I build beautiful cross-platform mobile applications using Flutter.
              Specializing in creating stunning, responsive, and user-centric interfaces
              that work seamlessly across iOS, Android, and Web.
            </motion.p>

            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="https://www.linkedin.com/in/kareem-ibrahim-k99/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.div>
                LinkedIn
              </motion.a>

              <motion.a
                href="https://github.com/Karimmohamed2"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Github className="w-5 h-5" />
                </motion.div>
                GitHub
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [-20, 20, -20],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <motion.div
                className="bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-600 p-2 rounded-3xl shadow-2xl"
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl">
<div className="aspect-square rounded-xl overflow-hidden relative">
   <img
    src="\images\graduation.jpg"
    alt="preview"
    className="absolute inset-0 w-full h-full object-cover"
  />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Elements */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-20 h-20 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 opacity-20 blur-xl"
                animate={{
                  x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                  y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}

            <motion.div
              className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <div className="w-full h-full bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 dark:from-pink-900 dark:via-purple-900 dark:to-indigo-900 rounded-full blur-3xl opacity-30"></div>
            </motion.div>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
          onClick={() => scrollToSection('about')}
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-12 h-12 text-gray-400 dark:text-gray-500" />
        </motion.button>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10"
        >
          <motion.div variants={fadeInUp}>
            <motion.h2
              className="text-6xl font-black mb-6"
              whileInView={{ x: [50, 0], opacity: [0, 1] }}
              transition={{ duration: 0.8 }}
            >
              <span className="block text-sm tracking-wider text-gray-500 dark:text-gray-400 mb-2">FLUTTER DEVELOPER</span>
              <span className="block dark:text-white">ABOUT ME</span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-5xl"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: '200% auto' }}
              >
                introduce
              </motion.span>
            </motion.h2>
            <motion.p
              className="text-gray-700 dark:text-gray-300 leading-relaxed"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              I'm Kareem Mohamed Ibrahim, proficient in building cross-platform mobile applications with a single codebase for iOS, Android, and web. Expertise in creating visually stunning, responsive, and user-centric interfaces using Flutter widgets. Leveraging Flutter's hot reload for rapid development and seamless debugging. Writing maintainable, scalable, and well-documented code for long-term success. Experienced in connecting apps with RESTful APIs, Firebase, and third-party services.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="relative"
          >
            <motion.div
              className="bg-gradient-to-br from-pink-600 to-purple-600 p-2 rounded-2xl"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring" }}
            >
              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl">
                <motion.div
  className="aspect-[3/4] rounded-lg overflow-hidden relative"
  animate={{ rotate: [0, 5, 0, -5, 0] }}
  transition={{ duration: 5, repeat: Infinity }}
>
  <img
    src="\images\wedding.png"
    alt="preview"
    className="absolute inset-0 w-full h-full object-cover"
  />
                  <Code2 className="w-32 h-32 text-gray-400 dark:text-gray-500" />
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ delay: 0.5 }}
              className="absolute -right-4 -bottom-4 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-lg border-2 border-black dark:border-purple-600"
            >
              <p className="font-bold text-xl dark:text-white">KAREEM IBRAHIM</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-indigo-950 px-6 py-20 transition-colors duration-500">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-7xl font-black mb-12"
            whileInView={{ scale: [0.8, 1] }}
            transition={{ duration: 0.5 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-4xl">
              personal
            </span>
            <span className="block dark:text-white">Education</span>
            <span className="block text-5xl mt-2 dark:text-gray-200">2021-2025</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-4 border-blue-600 dark:border-purple-600 relative overflow-hidden group"
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-bl-full opacity-10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <GraduationCap className="w-16 h-16 text-blue-600 dark:text-purple-400 mb-4" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-4 dark:text-white">Faculty of Computers and Information</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">Software Engineering Department</p>
              <p className="text-gray-600 dark:text-gray-300 mb-2">Menofia University</p>
              <p className="text-gray-600 dark:text-gray-300 mb-2">Grade: 2.6 (GPA)</p>
              <p className="text-gray-600 dark:text-gray-300">Graduation Project Degree: Excellent</p>
            </motion.div>

           
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-7xl font-black mb-12"
            whileInView={{ rotateY: [90, 0] }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-4xl">
              my
            </span>
            <span className="block dark:text-white">Experience</span>
          </motion.h2>

          <div className="space-y-8">
            <motion.div
              variants={fadeInUp}
              whileHover={{ x: 10, scale: 1.02 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-l-8 border-purple-600 shadow-lg"
            >
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div>
                  <motion.h3
                    className="text-3xl font-bold mb-2 dark:text-white"
                    whileHover={{ scale: 1.05, color: "#a855f7" }}
                  >
                    Intern Flutter Developer
                  </motion.h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">National Telecommunications Institute</p>
                </div>
                <motion.span
                  className="bg-purple-600 text-white px-4 py-2 rounded-full font-bold"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  1/2/2025 - 3/4/2025
                </motion.span>
              </div>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>Developed cross-platform mobile applications for various clients</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>Implemented RESTful API integration and Firebase services</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>Created responsive UI designs with attention to user experience</span>
                </motion.li>
              </ul>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ x: 10, scale: 1.02 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-l-8 border-blue-600 shadow-lg"
            >
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div>
                  <motion.h3
                    className="text-3xl font-bold mb-2 dark:text-white"
                    whileHover={{ scale: 1.05, color: "#3b82f6" }}
                  >
                    Intern Flutter Developer
                  </motion.h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">Route Academy</p>
                </div>
                <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-bold">17/5/2025 - 17/9/2025</span>
              </div>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>Learned Flutter framework fundamentals and best practices</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>Collaborated on team projects using Git and GitHub</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>Built several practice applications and UI components</span>
                </motion.li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-slate-900 px-6 py-20 transition-colors duration-500">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-7xl font-black mb-12 text-center"
            whileInView={{ scale: [0.5, 1.1, 1] }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-4xl">
              my
            </span>
            <span className="dark:text-white">PROJECTS</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.05, rotateZ: 2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl relative group"
            >
              <div className="h-64 bg-gradient-to-br from-pink-200 to-red-200 dark:from-pink-900 dark:to-red-900 flex items-center justify-center relative overflow-hidden">
  <img 
    src="\images\space_app.png"
    
    className="w-190 h-190 object-contain relative z-10"
  />
</div>
              <div className="p-6">
                <motion.div
                  className="w-12 h-1 bg-red-600 mb-4"
                  whileHover={{ width: "100%" }}
                />
                <h3 className="text-2xl font-bold mb-3 dark:text-white">Space </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">This app aims to aware the space lovers about their celestial observation opportunities</p>
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                   href="https://github.com/Karimmohamed2/space.git"  
            target="_blank"  
            rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex-1 justify-center"
                  >
                    <ExternalLink className="w-6 h-6" />
                  
                  </motion.a>

                </div>
              </div>
            </motion.div>


             <motion.div
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.05, rotateZ: 2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl relative group"
            >
             <div className="h-64 bg-gradient-to-br from-pink-200 to-red-200 dark:from-pink-900 dark:to-red-900 flex items-center justify-center relative overflow-hidden">
  <img 
    src="\images\news_app.png"
    
    className="w-190 h-190 object-contain relative z-10"
  />
</div>
              <div className="p-6">
                <motion.div
                  className="w-12 h-1 bg-red-600 mb-4"
                  whileHover={{ width: "100%" }}
                />
                <h3 className="text-2xl font-bold mb-3 dark:text-white">News </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">This app aims to aware the public about their fact-based reporting opportunities</p>
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                   href="https://github.com/Karimmohamed2/news.git"  
            target="_blank"  
            rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex-1 justify-center"
                  >
                    <ExternalLink className="w-6 h-6" />
                  
                  </motion.a>

                </div>
              </div>
            </motion.div>




             <motion.div
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.05, rotateZ: 2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl relative group"
            >
              <div className="h-64 bg-gradient-to-br from-pink-200 to-red-200 dark:from-pink-900 dark:to-red-900 flex items-center justify-center relative overflow-hidden">
  <img 
    src="\images\islami_app.png" 
    
    className="w-190 h-190 object-contain relative z-10"
  />
</div>
              <div className="p-6">
                <motion.div
                  className="w-12 h-1 bg-red-600 mb-4"
                  whileHover={{ width: "100%" }}
                />
                <h3 className="text-2xl font-bold mb-3 dark:text-white">Islami </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">This app aims to aware the muslims about their opportunities</p>
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                     href="https://github.com/Karimmohamed2/Islami.git"  
            target="_blank"  
            rel="noopener noreferrer"  
                    className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex-1 justify-center"
                  >
                    <ExternalLink className="w-6 h-6" />
                   
                  </motion.a>

                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.05, rotateZ: -2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl relative group"
            >
              <div className="h-64 bg-gradient-to-br from-pink-200 to-red-200 dark:from-pink-900 dark:to-red-900 flex items-center justify-center relative overflow-hidden">
  <img 
    src="\images\evently_app.png"
    className="w-190 h-190 object-contain relative z-10"
  />
</div>
              <div className="p-6">
                <motion.div
                  className="w-12 h-1 bg-teal-600 mb-4"
                  whileHover={{ width: "100%" }}
                />
                <h3 className="text-2xl font-bold mb-3 dark:text-white">Evently</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">This app aims to aware the community about their local gathering opportunities</p>
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                   href="https://github.com/Karimmohamed2/evently.git"  
            target="_blank"  
            rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex-1 justify-center"
                  >
                    <ExternalLink className="w-6 h-6" />
                    
                  </motion.a>
                  
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.05, rotateZ: 2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl relative group"
            >
              <div className="h-64 bg-gradient-to-br from-pink-200 to-red-200 dark:from-pink-900 dark:to-red-900 flex items-center justify-center relative overflow-hidden">
  <img 
    src="\images\contact_app.png"
    className="w-150 h-130 object-contain relative z-10"
  />
</div>
              <div className="p-6">
                <motion.div
                  className="w-12 h-1 bg-yellow-600 mb-4"
                  whileHover={{ width: "100%" }}
                />
                <h3 className="text-2xl font-bold mb-3 dark:text-white">Contact</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">This app aims to aware the users about their contact organization opportunities</p>
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                   href="https://github.com/Karimmohamed2/contact_app.git"  
            target="_blank"  
            rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex-1 justify-center"
                  >
                    <ExternalLink className="w-6 h-6" />
                   
                  </motion.a>
                  
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-7xl font-black mb-12 text-center"
            whileInView={{ scale: [0.5, 1], rotate: [10, 0] }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-4xl">
              professional
            </span>
            <span className="dark:text-white">SKILLS</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex justify-between mb-3">
                  <motion.span
                    className="text-xl font-bold dark:text-white"
                    whileHover={{ scale: 1.1, color: "#a855f7" }}
                  >
                    {skill.name}
                  </motion.span>
                  <motion.span
                    className="text-lg font-bold text-gray-600 dark:text-gray-300"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.1 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/30"
                      animate={{
                        x: ['-100%', '100%']
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Tools Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 px-6 py-20 transition-colors duration-500">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-6xl w-full"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-7xl font-black mb-12 text-center"
            whileInView={{ rotateX: [90, 0] }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 italic font-serif text-4xl">
              development
            </span>
            <span className="dark:text-white">TOOLS</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.name}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.15, rotate: 10, z: 50 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl flex flex-col items-center justify-center text-center group cursor-pointer border-2 border-transparent hover:border-purple-600 transition-all"
                >
                  <motion.div
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 180, 360]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  >
                    <Icon className="w-16 h-16 text-purple-600 dark:text-purple-400 mb-4 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors" />
                  </motion.div>
                  <motion.h3
                    className="text-lg font-bold dark:text-white"
                    whileHover={{ scale: 1.1 }}
                  >
                    {tool.name}
                  </motion.h3>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900 dark:from-black dark:to-purple-950 text-white px-6 py-20 relative overflow-hidden transition-colors duration-500">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-10 blur-3xl"
              animate={{
                x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                scale: [1, 2, 1],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
          className="max-w-4xl w-full text-center relative z-10"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-6xl font-black mb-16"
            whileInView={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.8 }}
          >
            Contact Me
          </motion.h2>

          <div className="space-y-8">
            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.1, x: 10 }}
              className="flex items-center justify-center gap-4 text-3xl bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer"
            >
              <motion.div
                animate={{ rotate: [0, 20, 0, -20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Phone className="w-12 h-12" />
              </motion.div>
              <span className="font-bold">01142835634</span>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.1, x: 10 }}
              className="flex items-center justify-center gap-4 text-2xl bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer"
            >
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Mail className="w-12 h-12" />
              </motion.div>
              <span>km4761554@gmail.com</span>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.1, x: 10 }}
              className="flex items-center justify-center gap-4 text-xl bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Linkedin className="w-12 h-12" />
              </motion.div>
              <span>www.linkedin.com/in/kareem-ibrahim-k99/</span>
            </motion.div>
          </div>

          <motion.div
            variants={fadeInUp}
            className="mt-20"
            whileInView={{ scale: [0.8, 1] }}
            transition={{ duration: 0.6 }}
          >
            <motion.h3
              className="text-6xl font-black mb-4"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 italic font-serif text-5xl"
                style={{ backgroundSize: '200% auto' }}
              >
                let's work
              </motion.span>
              <motion.span
                className="block mt-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                TOGETHER
              </motion.span>
            </motion.h3>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black text-white py-8 text-center border-t border-gray-800">
        <motion.p
          className="text-sm text-gray-400"
          whileHover={{ scale: 1.05, color: "#a855f7" }}
        >
          © 2026 Kareem Ibrahim. All rights reserved.
        </motion.p>
      </footer>
    </div>
  );
}