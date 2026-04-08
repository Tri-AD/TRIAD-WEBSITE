import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';

export default function HireUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    project: '',
    volume: '',
    currency: 'USD ($)',
    budget: '',
    discord: '',
    notes: '',
  });

  const [isClosing, setIsClosing] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const serviceId = (import.meta as any).env.VITE_EMAILJS_SERVICE_ID;
      const templateId = (import.meta as any).env.VITE_EMAILJS_TEMPLATE_ID_HIRE;
      const publicKey = (import.meta as any).env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Email configuration is missing');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
          project_reference: formData.project,
          monthly_volume: formData.volume,
          budget: `${formData.currency} ${formData.budget}`,
          discord: formData.discord,
          additional_info: formData.notes,
        },
        publicKey
      );

      setIsClosing(true);
      setTimeout(() => {
        setIsSubmitted(true);
      }, 1000); // Wait for close animation
    } catch (error: any) {
      console.error("EmailJS Error:", error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] px-2 py-28 md:px-12 md:py-32 flex items-center justify-center font-serif text-[#3e2723] overflow-hidden relative">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(60,40,20,0.4)_0%,rgba(10,10,10,1)_100%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none" />

      <div className="w-full max-w-3xl relative z-10 perspective-[1000px] flex flex-col items-center">
        
        {!isSubmitted ? (
          <>
            {/* Top Roller */}
            <div className="w-full h-10 bg-gradient-to-b from-[#4a3018] via-[#8b5a2b] to-[#2c1e14] rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.6)] z-20 relative border-y border-[#3a2008]">
              <div className="absolute -left-3 top-0 w-6 h-10 bg-gradient-to-r from-[#2c1e14] to-[#4a3018] rounded-full border border-[#1a0f04]" />
              <div className="absolute -right-3 top-0 w-6 h-10 bg-gradient-to-l from-[#2c1e14] to-[#4a3018] rounded-full border border-[#1a0f04]" />
            </div>

            {/* Scroll Paper */}
            <motion.div
              initial={{ height: 0, rotateX: -5 }}
              animate={isClosing ? { height: 0, rotateX: -5 } : { height: 'auto', rotateX: 0 }}
              transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
              className="w-full bg-[#f4e4bc] shadow-[inset_0_0_60px_rgba(139,90,43,0.4),0_30px_60px_rgba(0,0,0,0.8)] relative overflow-hidden origin-top"
            >
              {/* Paper Texture */}
              <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] pointer-events-none mix-blend-multiply" />
              
              <motion.div 
                animate={isClosing ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="p-4 sm:p-8 md:p-16 relative z-10"
              >
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 md:mb-10 text-[#2c1e14] italic drop-shadow-sm">Hire Us</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <InputField label="Your Name" name="name" value={formData.name} onChange={setFormData} />
                    <InputField label="Your Contact (Email)" name="email" value={formData.email} onChange={setFormData} type="email" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <InputField label="Messenger Number" name="phone" value={formData.phone} onChange={setFormData} required={false} />
                    <InputField label="Country of Origin" name="country" value={formData.country} onChange={setFormData} />
                  </div>
                  
                  <div className="space-y-2 group">
                    <label className="block text-base md:text-lg font-semibold text-[#4a3018] transition-colors group-focus-within:text-[#8b0000]">Describe the Videos & Paste Reference Links if Available</label>
                    <textarea required name="project" value={formData.project} onChange={(e) => setFormData({...formData, project: e.target.value})} className="w-full h-24 bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none p-2 italic text-[#2c1e14] resize-none transition-colors" placeholder="I seek a cinematic masterpiece like..." />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <SelectField label="How Many Creations Per Month?" name="volume" value={formData.volume} onChange={setFormData} options={['1–5', '5–10', '10+']} />
                    
                    <div className="space-y-2 group">
                      <label className="block text-base md:text-lg font-semibold text-[#4a3018] transition-colors group-focus-within:text-[#8b0000]">Proposed Budget Offering</label>
                      <div className="flex gap-2">
                        <select 
                          name="currency" 
                          value={formData.currency} 
                          onChange={(e) => setFormData({...formData, currency: e.target.value})} 
                          className="w-1/3 bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none py-3 md:py-2 italic text-[#2c1e14] transition-colors cursor-pointer appearance-none"
                        >
                          <option value="USD ($)" className="bg-[#f4e4bc]">USD ($)</option>
                          <option value="Rupees (₹)" className="bg-[#f4e4bc]">Rupees (₹)</option>
                        </select>
                        <input 
                          required 
                          type="text" 
                          name="budget" 
                          value={formData.budget} 
                          onChange={(e) => setFormData({...formData, budget: e.target.value})} 
                          placeholder="e.g. 500, Estimated, or N/A"
                          className="w-2/3 bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none py-3 md:py-2 italic text-[#2c1e14] transition-colors placeholder-[#8b5a2b]/60" 
                        />
                      </div>
                    </div>
                  </div>

                  <InputField label="Discord Identity" name="discord" value={formData.discord} onChange={setFormData} required={false} />
                  
                  <div className="space-y-2 group">
                    <label className="block text-lg font-semibold text-[#4a3018] transition-colors group-focus-within:text-[#8b0000]">Additional Notes or Instructions</label>
                    <textarea name="notes" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="w-full h-20 bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none p-2 italic text-[#2c1e14] resize-none transition-colors" />
                  </div>

                  {errorMessage && (
                    <div className="text-red-700 font-bold text-center bg-red-100/50 p-3 rounded-lg border border-red-500/30">
                      {errorMessage}
                    </div>
                  )}

                  <div className="flex justify-center pt-6 md:pt-10 pb-4">
                    <motion.button
                      disabled={isSubmitting}
                      whileHover={!isSubmitting ? { scale: 1.05, boxShadow: "0 0 20px rgba(139,0,0,0.6)" } : {}}
                      whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                      className={`w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#a00000] to-[#500000] text-[#f4e4bc] font-bold text-lg md:text-xl border-4 border-[#3e2723] shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_0_15px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
                      <span className="relative z-10 drop-shadow-md tracking-widest">{isSubmitting ? 'SEALING...' : 'SEAL'}</span>
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>

            {/* Bottom Roller */}
            <div className="w-full h-10 bg-gradient-to-b from-[#4a3018] via-[#8b5a2b] to-[#2c1e14] rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.6)] z-20 relative border-y border-[#3a2008]">
              <div className="absolute -left-3 top-0 w-6 h-10 bg-gradient-to-r from-[#2c1e14] to-[#4a3018] rounded-full border border-[#1a0f04]" />
              <div className="absolute -right-3 top-0 w-6 h-10 bg-gradient-to-l from-[#2c1e14] to-[#4a3018] rounded-full border border-[#1a0f04]" />
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center text-[#d4af37] bg-[#1a0f04]/80 p-12 rounded-2xl border border-[#d4af37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)] backdrop-blur-sm"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#a00000] to-[#500000] border-4 border-[#3e2723] shadow-[0_0_30px_rgba(139,0,0,0.5)] flex items-center justify-center">
              <svg className="w-12 h-12 text-[#f4e4bc]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">Application Received</h2>
            <p className="text-xl text-[#f4e4bc]/80 italic">Your request has been received. We will contact you as soon as possible.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, type = 'text', required = true }: any) {
  return (
    <div className="space-y-2 group">
      <label className="block text-base md:text-lg font-semibold text-[#4a3018] transition-colors group-focus-within:text-[#8b0000]">{label}</label>
      <input required={required} type={type} name={name} value={value} onChange={(e) => onChange((prev: any) => ({...prev, [name]: e.target.value}))} className="w-full bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none py-3 md:py-2 italic text-[#2c1e14] transition-colors" />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }: any) {
  return (
    <div className="space-y-2 group">
      <label className="block text-base md:text-lg font-semibold text-[#4a3018] transition-colors group-focus-within:text-[#8b0000]">{label}</label>
      <select required name={name} value={value} onChange={(e) => onChange((prev: any) => ({...prev, [name]: e.target.value}))} className="w-full bg-transparent border-b-2 border-[#8b5a2b]/50 focus:border-[#8b0000] outline-none py-3 md:py-2 italic text-[#2c1e14] transition-colors cursor-pointer appearance-none">
        <option value="" disabled>Select...</option>
        {options.map((opt: string) => <option key={opt} value={opt} className="bg-[#f4e4bc]">{opt}</option>)}
      </select>
    </div>
  );
}
