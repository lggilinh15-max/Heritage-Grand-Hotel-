/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useState, useEffect, ReactNode } from 'react';
import { ChevronRight, Menu, X, ArrowRight, Play, Compass, Calendar, User } from 'lucide-react';

const SECTIONS = {
  HERO: 'hero',
  STORY: 'story',
  ROOMS: 'rooms',
  DINING: 'dining',
  WELLNESS: 'wellness',
};

const Reveal = ({ children, width = "fit-content" }: { children: ReactNode, width?: "fit-content" | "100%" }) => {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, delay: 0.25, ease: [0.25, 1, 0.5, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'The Legacy', id: SECTIONS.STORY },
    { name: 'Rooms & Suites', id: SECTIONS.ROOMS },
    { name: 'Gastronomy', id: SECTIONS.DINING },
    { name: 'Wellness', id: SECTIONS.WELLNESS },
    { name: 'Exclusive Offers', id: '#' },
    { name: 'Contact', id: '#' },
  ];

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-heritage-cream py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center space-x-12">
          <button onClick={() => setIsMenuOpen(true)} className="flex items-center space-x-3 group outline-none">
            <div className="w-6 h-4 flex flex-col justify-between overflow-hidden">
              <span className={`w-full h-[1px] ${isScrolled ? 'bg-heritage-ink' : 'bg-white'} group-hover:translate-x-1 transition-transform`}></span>
              <span className={`w-2/3 h-[1px] ${isScrolled ? 'bg-heritage-ink' : 'bg-white'} group-hover:translate-x-3 transition-transform duration-300`}></span>
              <span className={`w-full h-[1px] ${isScrolled ? 'bg-heritage-ink' : 'bg-white'} group-hover:translate-x-1 transition-transform duration-500`}></span>
            </div>
            <span className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${isScrolled ? 'text-heritage-ink' : 'text-white'}`}>Experience</span>
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-none">
          <h1 className={`text-3xl md:text-4xl italic lowercase tracking-tight leading-none transition-colors duration-700 ${isScrolled ? 'text-heritage-ink' : 'text-white'}`}>
            l'avenir
          </h1>
          <p className={`text-[9px] tracking-[0.4em] uppercase transition-colors duration-700 ${isScrolled ? 'text-heritage-gold' : 'text-heritage-gold/80'}`}>
            Grand Hotel & Spa
          </p>
        </div>

        <div className="flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-semibold">
          <button className={`hidden md:block transition-colors duration-700 ${isScrolled ? 'text-heritage-ink' : 'text-white'} hover:text-heritage-gold`}>
            Inquiry
          </button>
          <button className={`p-2 border rounded-full transition-all duration-700 ${isScrolled ? 'border-heritage-ink/10 text-heritage-ink' : 'border-white/20 text-white'}`}>
            <User size={16} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 100 }}
            className="fixed inset-0 bg-heritage-ink text-heritage-cream z-50 flex"
          >
            <div className="flex-1 p-12 md:p-24 flex flex-col justify-between">
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="self-start flex items-center space-x-3 text-[11px] uppercase tracking-[0.2em] opacity-60 hover:opacity-100 transition-opacity"
              >
                <X size={16} /> <span>Close</span>
              </button>
              
              <div className="space-y-8">
                {menuItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i + 0.3 }}
                  >
                    <button 
                      onClick={() => scrollToSection(item.id)}
                      className="text-4xl md:text-6xl font-serif hover:italic hover:text-heritage-gold transition-all duration-300 block outline-none"
                    >
                      {item.name}
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="flex space-x-12 text-[10px] uppercase tracking-widest opacity-40">
                <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Journal</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
              </div>
            </div>
            
            <div className="hidden lg:block flex-1 relative overflow-hidden">
              <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                src="https://picsum.photos/seed/luxury-hallway/1200/1800"
                alt="Luxury hallway"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section id={SECTIONS.HERO} className="relative h-[90vh] md:h-screen w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-heritage-ink/30 z-10"></div>
        <img 
          src="https://picsum.photos/seed/hotel-exterior/1920/1080" 
          alt="European Grand Hotel"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ opacity }}
        >
          <span className="text-[9px] md:text-[11px] text-white/80 uppercase tracking-[0.4em] mb-4 block">Est. 1892 · Mediterranean Coast</span>
          <h2 className="text-4xl sm:text-6xl md:text-[112px] text-white font-serif mb-8 max-w-5xl leading-[1.1] md:leading-[0.85] tracking-tight">
            Timeless <span className="italic block md:inline md:pl-24">Elegance</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mt-12">
            <button className="w-full md:w-auto px-10 py-4 bg-white text-heritage-ink text-[10px] md:text-[11px] uppercase tracking-widest font-medium hover:bg-heritage-gold hover:text-white transition-all duration-300">
              Reserve Your Stay
            </button>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="flex items-center space-x-3 text-white group"
            >
              <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center group-hover:border-white transition-colors">
                <Play size={14} fill="white" />
              </div>
              <span className="text-[10px] md:text-[11px] uppercase tracking-widest">Watch Film</span>
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <div className="w-[1px] h-8 md:h-12 bg-white/40"></div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-heritage-ink flex items-center justify-center"
          >
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-8 right-8 z-[110] w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors border border-white/10 rounded-full hover:bg-white/5"
            >
              <X size={24} />
            </button>
            
            <div className="relative w-full h-full max-w-[90vw] max-h-[80vh] flex flex-col items-center justify-center">
              <video 
                autoPlay 
                controls 
                className="w-full h-full object-contain shadow-2xl rounded-sm"
              >
                <source src="https://player.vimeo.com/external/494252666.hd.mp4?s=6217c1897c83f98bc05bf68370dd8a8d11c0f0ef&profile_id=175" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="mt-8 text-center">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-2 block">Cinematic Journey</span>
                <h3 className="text-2xl font-serif text-white">The Art of L'Avenir</h3>
              </div>
            </div>
            
            {/* Background Texture/Grain for Cinematic Feel */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-noise"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-12 right-12 z-20 hidden lg:block">
        <div className="flex items-center space-x-4 text-white/60">
          <span className="text-[10px] uppercase tracking-widest">Current Temp 22°C</span>
          <div className="w-8 h-[1px] bg-white/20"></div>
          <span className="text-[10px] uppercase tracking-widest">St. Tropez, FR</span>
        </div>
      </div>
    </section>
  );
};

const TheLegacy = () => {
  const { scrollYProgress: legacyScroll } = useScroll();
  const legacyY = useTransform(legacyScroll, [0.1, 0.3], [0, -100]);

  return (
    <section id={SECTIONS.STORY} className="py-16 md:py-48 bg-heritage-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="hidden lg:block lg:col-span-1">
             <span className="vertical-rl -rotate-180 text-[11px] uppercase tracking-widest text-heritage-ink/30 h-full flex items-center justify-center border-r border-heritage-ink/10">
               Volume I · Heritage
             </span>
          </div>
          
          <div className="lg:col-span-5 lg:pr-12 flex flex-col justify-center">
            <Reveal>
              <h3 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
                A sanctuary where <span className="italic">history</span> meets modern elegance.
              </h3>
            </Reveal>
            <Reveal width="100%">
              <p className="text-heritage-ink/70 leading-relaxed mb-6 text-base md:text-lg font-light">
                Since our gates first opened in the late 19th century, L'Avenir has served as a silent witness to European high society. Our walls whisper stories of creative revolutions and clandestine romances.
              </p>
            </Reveal>
            <Reveal width="100%">
              <p className="text-heritage-ink/70 leading-relaxed mb-10 text-base md:text-lg font-light">
                Today, we continue that legacy of discrete luxury, offering a haven of peace where every detail is an intentional gesture of hospitality.
              </p>
            </Reveal>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <a href="#" className="inline-flex items-center space-x-4 group luxury-underline pb-1">
                <span className="text-[11px] uppercase tracking-[0.2em] font-medium">Explore the History</span>
                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-6 mt-8 lg:mt-0 relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <motion.div
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
                className="w-full h-full"
              >
                <motion.img 
                  style={{ y: legacyY }}
                  src="https://picsum.photos/seed/vintage-architecture/800/1000" 
                  alt="Vintage Architectural Details"
                  className="w-full h-[120%] object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-20 w-40 md:w-64 aspect-square bg-heritage-burgundy p-6 md:p-8 flex flex-col justify-between"
              >
                <span className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-widest">Notable Quote</span>
                <p className="text-white font-serif italic text-base md:text-lg leading-relaxed">
                  "The most beautiful hotel is the one that makes you feel at home, only grander."
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Accommodations = () => {
  const [selectedRoom, setSelectedRoom] = useState<null | { title: string, category: string, images: string[], desc: string }>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isBooking, setIsBooking] = useState(false);

  const rooms = [
    { 
      title: 'The Royal Suite', 
      category: 'Prestige', 
      images: ['elegant-suite', 'luxury-living', 'royal-bedroom'], 
      desc: 'Experience the pinnacle of luxury in our most exclusive suite, featuring hand-carved furniture and a private terrace overlooking the sea.' 
    },
    { 
      title: 'Riviera View', 
      category: 'Signature', 
      images: ['ocean-view', 'coast-terrace', 'riviera-bath'], 
      desc: 'A breathtaking vista of the Mediterranean coast, where every sunrise feels like a personal masterpiece.' 
    },
    { 
      title: 'Garden Sanctuary', 
      category: 'Luxury', 
      images: ['garden-room', 'secret-garden', 'nature-retreat'], 
      desc: 'Find peace among the scent of blooming jasmine and century-old olive trees in your private boutique garden.' 
    },
  ];

  const handleClose = () => {
    setSelectedRoom(null);
    setIsBooking(false);
    setActiveImageIndex(0);
  };

  const nextImage = () => {
    if (selectedRoom) {
      setActiveImageIndex((prev) => (prev + 1) % selectedRoom.images.length);
    }
  };

  const prevImage = () => {
    if (selectedRoom) {
      setActiveImageIndex((prev) => (prev - 1 + selectedRoom.images.length) % selectedRoom.images.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedRoom) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedRoom]);

  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.3, 0.45], [0.95, 1]);

  return (
    <section id={SECTIONS.ROOMS} className="py-24 bg-heritage-ink text-white overflow-hidden">
      <motion.div style={{ scale }} className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24">
          <div className="max-w-xl">
            <Reveal>
              <span className="text-heritage-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Refined Living</span>
            </Reveal>
            <Reveal width="100%">
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">Retreat to your private <span className="italic">haven</span></h2>
            </Reveal>
          </div>
          <div className="mt-6 md:mt-0">
            <Reveal>
              <p className="text-white/50 text-sm max-w-xs mb-8">
                Curated interiors featuring hand-sourced Italian marble, French silk tapestries, and panoramic vistas.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
              onClick={() => setSelectedRoom(room)}
            >
              <div className="relative overflow-hidden mb-6 aspect-[3/4]">
                <img 
                  src={`https://picsum.photos/seed/${room.images[0]}/800/1000`} 
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 flex space-x-2">
                   <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-[9px] uppercase tracking-widest text-white">
                     {room.category}
                   </span>
                </div>
                <div className="absolute inset-0 bg-heritage-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-4 border border-white/30 rounded-full text-white backdrop-blur-sm">
                    <Play size={20} fill="white" />
                  </div>
                </div>
              </div>
              <h4 className="text-2xl font-serif mb-2 group-hover:text-heritage-gold transition-colors">{room.title}</h4>
              <p className="text-white/40 text-[10px] uppercase tracking-[0.2em]">Enter Virtual Tour</p>
              <div className="w-0 group-hover:w-full h-[1px] bg-heritage-gold transition-all duration-700 mt-4"></div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
           <button className="px-12 py-5 border border-white/20 hover:border-white text-[11px] uppercase tracking-widest transition-all duration-300">
             View All Collections
           </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-12 bg-heritage-ink/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-7xl h-full flex flex-col md:flex-row bg-[#121212] rounded-sm overflow-hidden border border-white/10 shadow-2xl"
            >
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white text-white hover:text-heritage-ink transition-all rounded-full border border-white/10"
              >
                <X size={20} />
              </button>

              <div className="relative flex-1 overflow-hidden group h-[60vh] md:h-auto bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      const swipe = info.offset.x;
                      if (swipe > 100) prevImage();
                      else if (swipe < -100) nextImage();
                    }}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  >
                     <img 
                      src={`https://picsum.photos/seed/${selectedRoom.images[activeImageIndex]}-wide/3000/2000`} 
                      alt={`${selectedRoom.title} view ${activeImageIndex + 1}`}
                      className="w-full h-full object-cover select-none pointer-events-none grayscale-[0.2]"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>
                
                {/* Navigation Arrows */}
                <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8 pointer-events-none">
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-white pointer-events-auto transition-all group/arrow"
                  >
                    <ArrowRight size={24} className="rotate-180 group-hover/arrow:-translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-white pointer-events-auto transition-all group/arrow"
                  >
                    <ArrowRight size={24} className="group-hover/arrow:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Progress Indicators */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
                  {selectedRoom.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`h-[2px] transition-all duration-500 ${i === activeImageIndex ? 'w-12 bg-heritage-gold' : 'w-6 bg-white/20'}`}
                    />
                  ))}
                </div>

                {/* Navigation Hint */}
                <div className="absolute bottom-6 left-12 text-[9px] uppercase tracking-[0.3em] text-white/40 hidden md:block">
                  View {activeImageIndex + 1} of {selectedRoom.images.length}
                </div>
              </div>

              <div className="w-full md:w-[450px] bg-[#1a1a1a] p-8 md:p-12 flex flex-col border-t md:border-t-0 md:border-l border-white/5 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {!isBooking ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col h-full justify-between"
                    >
                      <div>
                        <span className="text-heritage-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">{selectedRoom.category} Collection</span>
                        <h3 className="text-4xl font-serif text-white mb-8">{selectedRoom.title}</h3>
                        <p className="text-white/60 leading-relaxed font-light mb-12">
                          {selectedRoom.desc}
                        </p>
                        
                        <div className="space-y-6">
                           <div className="flex justify-between items-center border-b border-white/5 pb-4">
                             <span className="text-[10px] uppercase tracking-widest text-white/40">Area</span>
                             <span className="text-sm font-serif">140 m²</span>
                           </div>
                           <div className="flex justify-between items-center border-b border-white/5 pb-4">
                             <span className="text-[10px] uppercase tracking-widest text-white/40">Views</span>
                             <span className="text-sm font-serif">Panoramic Sea</span>
                           </div>
                           <div className="flex justify-between items-center border-b border-white/5 pb-4">
                             <span className="text-[10px] uppercase tracking-widest text-white/40">Occupancy</span>
                             <span className="text-sm font-serif">2 Adults</span>
                           </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => setIsBooking(true)}
                        className="w-full py-5 bg-white text-heritage-ink text-[11px] uppercase tracking-widest font-bold hover:bg-heritage-gold hover:text-white transition-all mt-12"
                      >
                        Check Availability
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="booking"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col h-full"
                    >
                      <button 
                        onClick={() => setIsBooking(false)}
                        className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest mb-8"
                      >
                         <ArrowRight size={14} className="rotate-180" />
                         <span>Back to details</span>
                      </button>

                      <h3 className="text-3xl font-serif text-white mb-8">Request Availability</h3>
                      
                      <div className="space-y-8 flex-1">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-white/40">Check-in</label>
                             <input type="date" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-white/40">Check-out</label>
                             <input type="date" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white" />
                          </div>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] uppercase tracking-widest text-white/40">Guests</label>
                           <select className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white appearance-none">
                              <option className="bg-[#1a1a1a]">1 Guest</option>
                              <option className="bg-[#1a1a1a]">2 Guests</option>
                              <option className="bg-[#1a1a1a]">3 Guests</option>
                           </select>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] uppercase tracking-widest text-white/40">Full Name</label>
                           <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white" />
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] uppercase tracking-widest text-white/40">Email Address</label>
                           <input type="email" placeholder="name@example.com" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white" />
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] uppercase tracking-widest text-white/40">Phone Number</label>
                           <input type="tel" placeholder="+33 ..." className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-heritage-gold transition-colors text-white" />
                        </div>
                      </div>

                      <button 
                        onClick={() => setIsBooking(false)}
                        className="w-full py-5 bg-heritage-gold text-white text-[11px] uppercase tracking-widest font-bold hover:bg-white hover:text-heritage-ink transition-all mt-12"
                      >
                        Send Inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Gastronomy = () => {
  const { scrollYProgress: gastronomyScroll } = useScroll();
  const rotate = useTransform(gastronomyScroll, [0.5, 0.7], [0, 45]);
  const scale = useTransform(gastronomyScroll, [0.5, 0.7], [0.8, 1]);

  return (
    <section id={SECTIONS.DINING} className="py-24 md:py-48 bg-heritage-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
             <div className="relative">
                <motion.div 
                  style={{ rotate, scale }}
                  className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl"
                >
                   <img 
                    src="https://picsum.photos/seed/fine-dining/800/800" 
                    alt="Culinary experience"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="absolute top-0 right-0 w-32 md:w-48 aspect-square bg-heritage-forest p-6 rounded-full flex items-center justify-center text-center -mr-10 -mt-10 animate-pulse">
                   <span className="text-white/80 text-[9px] uppercase tracking-widest leading-relaxed">Michelin Star<br/><span className="text-lg text-white font-serif">1998-2026</span></span>
                </div>
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="max-w-xl">
              <Reveal>
                <span className="text-heritage-forest text-[11px] uppercase tracking-[0.4em] mb-6 block">The Culinarist</span>
              </Reveal>
              <Reveal width="100%">
                <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">A journey of <span className="italic">sensory</span> perfection</h2>
              </Reveal>
              <Reveal width="100%">
                <p className="text-heritage-ink/70 text-lg font-light leading-relaxed mb-8">
                  Chef Marcelle Fontaine invites you to a table where seasonal ingredients from our own organic gardens are transformed into poetic compositions.
                </p>
              </Reveal>
              
              <div className="space-y-6 mb-12">
                {[
                  { name: 'Le Grand Salon', time: 'Dinner · Elegant' },
                  { name: 'Azure Terrace', time: 'Lunch · Casual' },
                  { name: 'Vintage Cellar', time: 'Private · Tasting' },
                ].map((item, i) => (
                  <motion.div 
                    key={item.name} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i + 0.5 }}
                    className="flex justify-between items-end border-bottom border-heritage-ink/10 pb-4"
                  >
                    <span className="text-2xl font-serif">{item.name}</span>
                    <span className="text-[10px] uppercase tracking-widest text-heritage-ink/40">{item.time}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-heritage-forest text-white px-10 py-4 text-[11px] uppercase tracking-widest hover:bg-heritage-ink transition-colors"
              >
                Reserve your Table
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Wellness = () => {
  const { scrollYProgress: wellnessScroll } = useScroll();
  const wellnessScale = useTransform(wellnessScroll, [0.7, 0.9], [0.8, 1]);

  return (
    <section id={SECTIONS.WELLNESS} className="py-24 md:py-48 bg-[#fdfcf9] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div style={{ scale: wellnessScale }} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative z-10">
            <Reveal>
              <span className="text-heritage-gold text-[10px] uppercase tracking-[0.4em] mb-4 block underline-offset-8">Sanctuary of Peace</span>
            </Reveal>
            <Reveal width="100%">
              <h2 className="text-5xl md:text-8xl font-serif leading-[0.9] mb-10">Rebirth <br/> <span className="italic pl-12 md:pl-24">of soul</span></h2>
            </Reveal>
            <Reveal width="100%">
              <p className="text-heritage-ink/60 font-light leading-relaxed mb-12 text-lg">
                Beneath the arched ceilings of our historical vaults, discover a sanctuary where time stands still. Our signature spa treatments blend ancient Mediterranean wisdom with modern scientific precision.
              </p>
            </Reveal>

            <div className="space-y-12 mb-12">
              {[
                { title: 'The Royal Hammam', desc: 'A ritual of purification with black soap and eucalyptus.' },
                { title: 'Mediterranean Infusion', desc: 'Deep tissue massage using locally sourced lavender and olive oils.' },
                { title: 'Vitality Waters', desc: 'Thermal infinity pool overlooking the cliffs of St. Tropez.' },
              ].map((service, i) => (
                <motion.div 
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 * i + 0.4, duration: 0.8 }}
                  className="group"
                >
                  <h4 className="text-xl font-serif mb-2 group-hover:text-heritage-gold transition-colors">{service.title}</h4>
                  <p className="text-xs text-heritage-ink/40 tracking-wider font-light">{service.desc}</p>
                  <div className="w-12 h-[1px] bg-heritage-gold/20 mt-4 group-hover:w-full transition-all duration-700"></div>
                </motion.div>
              ))}
            </div>

            <motion.button 
              whileHover={{ x: 10 }}
              className="text-[11px] uppercase tracking-widest border-b border-heritage-ink/20 pb-2 hover:border-heritage-gold transition-colors"
            >
              Discover the Spa Menu
            </motion.button>
          </div>

          <div className="lg:col-span-7 relative">
             <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="pt-24"
                >
                   <img 
                    src="https://picsum.photos/seed/luxury-spa-1/800/1200" 
                    alt="Spa treatment"
                    className="w-full aspect-[2/3] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div 
                   initial={{ opacity: 0, y: -100 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1 }}
                >
                   <img 
                    src="https://picsum.photos/seed/luxury-pool/800/1200" 
                    alt="Immersion pool"
                    className="w-full aspect-[2/3] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
             </div>
             
             {/* Float Floating Text */}
             <div className="absolute -right-24 top-1/2 -translate-y-1/2 vertical-rl hidden xl:block">
                <span className="text-[120px] font-serif text-heritage-ink/5 leading-none select-none">Immersion</span>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Light Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-heritage-gold/5 blur-[120px] -z-10"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#121212] text-white/80 pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
             <h2 className="text-2xl font-serif text-white mb-6 uppercase tracking-widest">L'HÉRITAGE</h2>
             <p className="text-xs leading-relaxed max-w-xs text-white/40 mb-8">
               Dedicated to the art of fine living. Providing unparalleled hospitality at the edge of the Mediterranean since the dawn of the golden age.
             </p>
             <div className="flex space-x-4">
                {['FB', 'IG', 'LI'].map(s => (
                  <div key={s} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[10px] hover:border-white transition-colors cursor-pointer">{s}</div>
                ))}
             </div>
          </div>
          
          <div className="flex flex-col space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-heritage-gold mb-4">The Hotel</span>
            <a href={`#${SECTIONS.STORY}`} className="text-xs hover:text-white transition-colors">History</a>
            <a href={`#${SECTIONS.ROOMS}`} className="text-xs hover:text-white transition-colors">Rooms & Suites</a>
            <a href={`#${SECTIONS.DINING}`} className="text-xs hover:text-white transition-colors">Gastronomy</a>
            <a href={`#${SECTIONS.WELLNESS}`} className="text-xs hover:text-white transition-colors">Wellness</a>
          </div>

          <div className="flex flex-col space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-heritage-gold mb-4">Legal</span>
            <a href="#" className="text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs hover:text-white transition-colors">Accessability</a>
            <a href="#" className="text-xs hover:text-white transition-colors">Cookies</a>
            <a href="#" className="text-xs hover:text-white transition-colors">Press Kit</a>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-heritage-gold mb-6">Concierge</span>
            <div className="space-y-2 mb-8">
               <p className="text-xs">+33 4 94 97 00 00</p>
               <p className="text-xs">contact@lheritage.fr</p>
               <p className="text-xs">15 Avenue de l'Héritage, 83990 Saint-Tropez</p>
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Newsletter" 
                className="w-full bg-transparent border-b border-white/20 pb-4 text-xs focus:outline-none focus:border-white transition-colors"
              />
              <button className="absolute right-0 bottom-4">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 opacity-30 text-[9px] uppercase tracking-[0.3em]">
           <p>© 2026 L'HÉritage Grand Hotel. All Rights Reserved.</p>
           <p className="mt-4 md:mt-0 italic font-serif">A member of prestigious collection</p>
        </div>
      </div>
    </footer>
  );
};

const BookNowFloating = () => {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (latest > 0.1) setIsVisible(true);
      else setIsVisible(false);
    });
  }, [scrollYProgress]);

  const scrollToRooms = () => {
    const el = document.getElementById(SECTIONS.ROOMS);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToRooms}
          className="fixed bottom-10 right-10 z-[40] hidden md:flex flex-col items-center group"
        >
          <div className="absolute inset-0 bg-heritage-gold rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative bg-heritage-ink border border-heritage-gold/30 text-white px-8 py-5 rounded-full shadow-2xl flex items-center space-x-4 overflow-hidden">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Book Now</span>
            <div className="w-1 h-1 bg-heritage-gold rounded-full"></div>
            <ArrowRight size={14} className="text-heritage-gold" />
            <div className="absolute inset-0 bg-heritage-gold/0 group-hover:bg-heritage-gold/5 transition-colors"></div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-heritage-cream">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[200] bg-heritage-ink flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl text-white italic lowercase mb-4">l'avenir</h1>
              <div className="w-12 h-[1px] bg-heritage-gold mx-auto animate-pulse"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Absolute Background Grid Lines */}
      <div className="fixed inset-0 grid grid-cols-12 pointer-events-none z-0 opacity-[0.03]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="border-r border-heritage-ink h-full"></div>
        ))}
      </div>

      {/* Decorative Frame Corners */}
      <div className="fixed top-6 left-6 w-4 h-4 border-t border-l border-heritage-gold/40 z-50 pointer-events-none"></div>
      <div className="fixed top-6 right-6 w-4 h-4 border-t border-r border-heritage-gold/40 z-50 pointer-events-none"></div>
      <div className="fixed bottom-6 left-6 w-4 h-4 border-b border-l border-heritage-gold/40 z-50 pointer-events-none"></div>
      <div className="fixed bottom-6 right-6 w-4 h-4 border-b border-r border-heritage-gold/40 z-50 pointer-events-none"></div>

      <Navbar />
      <Hero />
      <TheLegacy />
      <Accommodations />
      <Gastronomy />
      <Wellness />
      <Footer />
      
      <BookNowFloating />
    </div>
  );
}
