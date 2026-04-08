import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const storytellingVideos = [
  { id: 'qgVcQQU_gbg', title: 'The Art of Storytelling' },
  { id: '3TEEBCLsQcI', title: 'Cinematic Narrative' },
  { id: '-By2T-8D5HA', title: 'Visual Journey' },
  { id: 'ASZUPAN5Ec8', title: 'Emotional Arc' },
  { id: 'R7990GCe9qA', title: 'Documentary Style' },
];

const animeVideos = [
  { id: 'VlEwINYWzcE', title: 'Action Impact', customThumbnail: '/thumb1.jpg' },
  { id: 'BHOGsa-HO0c', title: 'Rhythmic Flow', customThumbnail: '/thumb2.jpg' },
  { id: 'tS_iXVvu7QQ', title: 'Visual Sync' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'storytelling' | 'anime' | null>(null);
  const [activeThumbnailCategory, setActiveThumbnailCategory] = useState<'anime' | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pt-28 md:pt-32 pb-20 px-4 md:px-8 overflow-x-hidden">
      {/* Ambient Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(60,60,120,0.05)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!activeCategory && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center min-h-[60vh]"
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center mb-12 font-display tracking-tight drop-shadow-lg">
                What would you like to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">explore?</span>
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                {/* Storytelling Card */}
                <div 
                  onClick={() => setActiveCategory('storytelling')} 
                  className="group relative aspect-[16/10] md:aspect-video rounded-2xl overflow-hidden cursor-pointer border border-gray-800 hover:border-blue-500/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]"
                >
                  <div className="absolute inset-0 bg-[url('https://img.youtube.com/vi/qgVcQQU_gbg/maxresdefault.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/70 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-widest uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] group-hover:text-blue-400 transition-colors duration-300 font-display">Storytelling</h2>
                    <div className="w-0 h-1 bg-blue-500 mt-4 transition-all duration-500 group-hover:w-24 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  </div>
                </div>

                {/* Anime Card */}
                <div 
                  onClick={() => setActiveCategory('anime')} 
                  className="group relative aspect-[16/10] md:aspect-video rounded-2xl overflow-hidden cursor-pointer border border-gray-800 hover:border-purple-500/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]"
                >
                  <div className="absolute inset-0 bg-[url('https://img.youtube.com/vi/VlEwINYWzcE/maxresdefault.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/70 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-widest uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] group-hover:text-purple-400 transition-colors duration-300 font-display">Anime</h2>
                    <div className="w-0 h-1 bg-purple-500 mt-4 transition-all duration-500 group-hover:w-24 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeCategory === 'storytelling' && (
            <motion.div
              key="storytelling"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-12">
                <button 
                  onClick={() => setActiveCategory(null)} 
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-gray-600 backdrop-blur-sm"
                >
                  <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  <span className="font-semibold tracking-widest uppercase text-xs md:text-sm">Back</span>
                </button>
                <h2 className="text-2xl md:text-4xl font-bold font-display tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Storytelling</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {storytellingVideos.map((video, index) => (
                  <motion.div 
                    key={video.id} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group flex flex-col gap-4"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 group-hover:border-blue-500/50 transition-all duration-500 shadow-lg group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] group-hover:scale-[1.02] bg-black">
                      <iframe 
                        src={`https://www.youtube.com/embed/${video.id}?rel=0`} 
                        title={video.title}
                        loading="lazy" 
                        className="w-full h-full transition-all duration-500 group-hover:brightness-110 border-0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen 
                      />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-300 group-hover:text-white transition-colors px-2 font-display">{video.title}</h3>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeCategory === 'anime' && (
            <motion.div
              key="anime"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-12">
                <button 
                  onClick={() => setActiveCategory(null)} 
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-gray-600 backdrop-blur-sm"
                >
                  <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  <span className="font-semibold tracking-widest uppercase text-xs md:text-sm">Back</span>
                </button>
                <h2 className="text-2xl md:text-4xl font-bold font-display tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Anime</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                {/* LEFT: YouTube Videos */}
                <div className="flex flex-col gap-8">
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display flex items-center gap-3 mb-2">
                    <span className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" /> 
                    Videos
                  </h3>
                  <div className="flex flex-col gap-8">
                    {animeVideos.map((video, index) => (
                      <motion.div 
                        key={video.id} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 group hover:border-purple-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] bg-black"
                      >
                        <iframe 
                          src={`https://www.youtube.com/embed/${video.id}?rel=0`} 
                          title={video.title}
                          loading="lazy" 
                          className="w-full h-full transition-all duration-500 group-hover:brightness-110 border-0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen 
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* RIGHT: Thumbnails */}
                <div className="flex flex-col gap-8">
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display flex items-center gap-3 mb-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" /> 
                    Thumbnails
                  </h3>
                  <div className="flex flex-col gap-8">
                    {/* Thumbnail 1 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border border-gray-800 group hover:border-blue-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] bg-black cursor-pointer"
                    >
                      <img 
                        src="/thumb1.jpg" 
                        alt="Anime Thumbnail 1" 
                        loading="lazy" 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 opacity-90 group-hover:opacity-100" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                    </motion.div>

                    {/* Thumbnail 2 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border border-gray-800 group hover:border-purple-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] bg-black cursor-pointer"
                    >
                      <img 
                        src="/thumb2.jpg" 
                        alt="Anime Thumbnail 2" 
                        loading="lazy" 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 opacity-90 group-hover:opacity-100" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thumbnails Section */}
        <div className="mt-24 border-t border-gray-800/50 pt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 font-display tracking-widest uppercase text-gray-400">
            Thumbnails
          </h2>
          
          <AnimatePresence mode="wait">
            {!activeThumbnailCategory ? (
              <motion.div
                key="thumbnail-selection"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                  {/* Anime Thumbnails Card */}
                  <div 
                    onClick={() => setActiveThumbnailCategory('anime')} 
                    className="group relative aspect-[16/10] md:aspect-video rounded-2xl overflow-hidden cursor-pointer border border-gray-800 hover:border-pink-500/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]"
                  >
                    <div className="absolute inset-0 bg-[url('/thumb1.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/70 group-hover:bg-black/40 transition-colors duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-widest uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] group-hover:text-pink-400 transition-colors duration-300 font-display">Anime</h3>
                      <div className="w-0 h-1 bg-pink-500 mt-4 transition-all duration-500 group-hover:w-24 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="anime-thumbnails"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-12">
                  <button 
                    onClick={() => setActiveThumbnailCategory(null)} 
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-gray-600 backdrop-blur-sm"
                  >
                    <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    <span className="font-semibold tracking-widest uppercase text-xs md:text-sm">Back</span>
                  </button>
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]" /> 
                    Anime Thumbnails
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Thumbnail 1 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 group hover:border-pink-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-black cursor-pointer"
                  >
                    <img 
                      src="/thumb1.jpg" 
                      alt="Anime Thumbnail 1" 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 opacity-90 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                  </motion.div>

                  {/* Thumbnail 2 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 group hover:border-pink-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-black cursor-pointer"
                  >
                    <img 
                      src="/thumb2.jpg" 
                      alt="Anime Thumbnail 2" 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 opacity-90 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
