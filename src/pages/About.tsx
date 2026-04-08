import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden px-6 pt-28 md:pt-32 pb-20"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[20%] w-[30%] h-[40%] bg-indigo-600/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[10%] right-[20%] w-[30%] h-[40%] bg-purple-600/10 blur-3xl rounded-full" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      </div>

      <div className="max-w-4xl w-full relative z-10 flex flex-col items-center">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4 drop-shadow-lg">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Triad</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full opacity-50" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="space-y-8 text-center md:text-left text-gray-300 text-lg md:text-xl leading-relaxed font-medium max-w-3xl"
        >
          <p>
            At Triad Agency, we don't just cut footage—we engineer retention. For over three years, we have partnered with creators to transform raw content into high-performing digital assets. Our focus is singular: helping you grow your channel and keep your audience engaged from the first frame to the last.
          </p>
          <p>
            We specialize in end-to-end content production, offering elite <span className="text-white font-bold">video editing</span>, high-conversion <span className="text-white font-bold">thumbnail design</span>, and data-driven <span className="text-white font-bold">content strategy</span>. Having collaborated with over 15 well-known creators, we understand the metrics that matter and the visual pacing required to dominate modern algorithms.
          </p>
          <p>
            We have a dedicated team of editors who ensure every project is delivered on time, meeting all client requirements with precision.
          </p>
        </motion.div>

        {/* Stats / Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-16 mb-16"
        >
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center backdrop-blur-sm shadow-xl">
            <h3 className="text-4xl font-extrabold text-indigo-400 mb-2">3+</h3>
            <p className="text-gray-400 font-medium uppercase tracking-widest text-sm">Years Experience</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center backdrop-blur-sm shadow-xl">
            <h3 className="text-4xl font-extrabold text-purple-400 mb-2">15+</h3>
            <p className="text-gray-400 font-medium uppercase tracking-widest text-sm">Top Creators</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center backdrop-blur-sm shadow-xl">
            <h3 className="text-4xl font-extrabold text-blue-400 mb-2">3</h3>
            <p className="text-gray-400 font-medium uppercase tracking-widest text-sm">Core Services</p>
          </div>
        </motion.div>

        {/* Closing Line & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 italic drop-shadow-md font-display">
            "Your content is your business. We treat it like ours."
          </h3>
          <motion.div whileHover={{ scale: 1.03 }} className="relative group rounded-full p-[2px] inline-block">
            <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full" />
            <Link 
              to="/hire-us" 
              className="relative block bg-[#050505] text-white px-10 py-4 rounded-full font-bold transition-colors font-display tracking-wide"
            >
              Work With Us
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
}
