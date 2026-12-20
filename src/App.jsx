
import { CalendarDays, MapPin, ArrowDown, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function App() {


  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [eventStarted, setEventStarted] = useState(false)

  useEffect(() => {
    const targetDate = new Date('2026-12-30T09:00:00+05:30').getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference <= 0) {
        setEventStarted(true)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setEventStarted(false)

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }

    updateCountdown()

    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [])

  const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 1800);

  return () => clearTimeout(timer);
}, []);


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenuOnEscape = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', closeMenuOnEscape)
    return () => window.removeEventListener('keydown', closeMenuOnEscape)
  }, [])

  
  return (
    <>
      {/* LOADING SCREEN */}
   {isLoading && (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center, #0f1e38 0%, #060d1a 100%)' }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${120 + i * 60}px`,
              height: `${120 + i * 60}px`,
              border: '1px solid rgba(212,175,104,0.08)',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)'
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>
      <motion.div
        initial={{ scale: 0.6, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 mx-auto mb-8 border border-[#d6b875]/30 rounded-full flex items-center justify-center"
        >
          <div className="w-2 h-2 rounded-full bg-[#d6b875]" />
        </motion.div>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl text-[#d6b875] tracking-[0.18em] sm:tracking-[0.3em] px-4">
          ARADHANA
        </h1>
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-3 px-6">
          <div className="h-px w-8 sm:w-12 shrink-0 bg-[#d6b875]/40" />
          <p className="text-white/50 text-[8px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.6em]">DIGITAL INVITATION</p>
          <div className="h-px w-8 sm:w-12 shrink-0 bg-[#d6b875]/40" />
        </div>
        <div className="w-64 h-[1px] bg-white/10 mt-12 mx-auto overflow-hidden rounded-full">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-[#d6b875] to-[#f0d898]"
          />
        </div>
        <p className="text-white/30 text-[9px] tracking-[0.5em] mt-4">PREPARING YOUR EXPERIENCE</p>
      </motion.div>
    </motion.div>
   )}

   <main className="min-h-screen text-white overflow-hidden relative" style={{ background: 'radial-gradient(ellipse at top, #0f1e38 0%, #060d1a 100%)' }}>

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-60 -left-60 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(212,175,104,0.08) 0%, transparent 70%)' }}
        />
        <motion.div animate={{ x: [0, -50, 0], y: [0, -60, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)' }}
        />
        <motion.div animate={{ x: [0, 30, 0], y: [0, -30, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(212,175,104,0.03) 0%, transparent 70%)' }}
        />
      </div>


      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-20 py-3 sm:py-5 border-b border-white/5" style={{ background: 'rgba(6,13,26,0.92)', backdropFilter: 'blur(20px)' }}>
        <a href="#" className="inline-flex min-h-11 flex-col justify-center text-xl md:text-2xl font-serif tracking-[0.2em] text-[#d6b875]">
          ARADHANA
          <span className="block text-[8px] tracking-[0.5em] text-white/40 mt-0.5">DIGITAL INVITATION</span>
        </a>
        <div className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.25em] text-white/50">
          {[["ABOUT","#details"],["AGENDA","#agenda"],["LOCATION","#location"],["COUNTDOWN","#countdown"],["RSVP","#rsvp"]].map(([l,h]) => (
            <a key={l} href={h} className="py-4 hover:text-[#d6b875] transition-colors duration-300 relative group">
              {l}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#d6b875] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-[#d6b875] hover:bg-[#d6b875]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d6b875]" aria-label="Toggle navigation menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full border-t border-white/5 md:hidden flex flex-col px-8 py-6 gap-5 text-[10px] tracking-[0.3em] text-white/70 shadow-2xl" style={{ background: 'rgba(6,13,26,0.97)', backdropFilter: 'blur(20px)' }}>
            {[["ABOUT","#details"],["AGENDA","#agenda"],["LOCATION","#location"],["COUNTDOWN","#countdown"],["RSVP","#rsvp"]].map(([l,h]) => (
              <a key={l} href={h} onClick={() => setMobileMenuOpen(false)} className="py-4 hover:text-[#d6b875] transition">{l}</a>
            ))}
          </div>
        )}
      </nav>



      {/* Hero */}
      <section className="relative min-h-[calc(100svh-5rem)] flex items-center justify-center px-6 py-24 md:py-32 text-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div key={i}
              className="absolute rounded-full border border-[#d4af68]/10"
              style={{ width: `${300 + i * 180}px`, height: `${300 + i * 180}px` }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 30 + i * 10, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-5xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center justify-center gap-2 sm:gap-3 mb-10 max-w-full px-2">
              <div className="h-px w-10 bg-[#d4af68]/60" />
              <p className="text-[#d4af68] text-[8px] sm:text-[10px] leading-5 tracking-[0.18em] sm:tracking-[0.5em]">ARADHANA DIGITAL INVITATION PVT LIMITED</p>
              <div className="h-px w-10 bg-[#d4af68]/60" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="w-px h-16 bg-gradient-to-b from-transparent via-[#d4af68]/60 to-transparent mx-auto mb-10"
          />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/65 tracking-[0.5em] text-xs mb-6">CORDIALLY INVITES YOU TO
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
            className="hero-title font-serif text-[clamp(3.15rem,16vw,6rem)] md:text-9xl font-light leading-[0.98] tracking-tight text-white"
          >
            ANNUAL
            <span className="block" style={{ WebkitTextStroke: '1px rgba(212,175,104,0.8)', color: 'transparent' }}>GENERAL</span>
            <span className="block text-[#d4af68] italic font-medium">MEETING</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/65 tracking-[1em] text-xl mt-6">2026
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 1 }}
            className="w-32 h-px mx-auto my-12" style={{ background: 'linear-gradient(90deg, transparent, #d4af68, transparent)' }}
          />
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }}
            className="text-white/75 text-sm md:text-base leading-8 md:leading-9 max-w-xl mx-auto font-light"
          >
            A gathering of vision, leadership and shared achievements.
            Join us as we reflect on our journey and look forward to a promising future.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col md:flex-row justify-center items-center gap-6 mt-14"
          >
            <div className="flex flex-col items-center gap-3 px-8 py-5 border border-white/10 rounded-xl min-w-56" style={{ background: 'rgba(212,175,104,0.07)' }}>
              <CalendarDays size={18} className="text-[#d4af68]" />
              <div className="text-center">
                <p className="text-white/65 text-[9px] tracking-[0.4em]">DATE</p>
                <p className="text-white text-sm tracking-wide mt-1">30 December 2026</p>
              </div>
            </div>
            <div className="hidden md:block h-8 w-px" style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,104,0.4), transparent)' }} />
            <div className="flex flex-col items-center gap-3 px-8 py-5 border border-white/10 rounded-xl min-w-56" style={{ background: 'rgba(212,175,104,0.07)' }}>
              <MapPin size={18} className="text-[#d4af68]" />
              <div className="text-center">
                <p className="text-white/65 text-[9px] tracking-[0.4em]">LOCATION</p>
                <p className="text-white text-sm tracking-wide mt-1">Colombo, Sri Lanka</p>
              </div>
            </div>
          </motion.div>
          <motion.a href="#details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
            className="inline-flex min-h-11 flex-col items-center justify-center gap-3 mt-16 text-white/60 hover:text-[#d4af68] transition-colors duration-300"
          >
            <span className="text-[9px] tracking-[0.4em]">EXPLORE EVENT</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <ArrowDown size={14} />
            </motion.div>
          </motion.a>
        </div>
      </section>

      {/* Save the Date Banner */}
      <section className="py-10 px-6 text-center border-y border-white/5 overflow-hidden" style={{ background: 'linear-gradient(90deg, rgba(212,175,104,0.03) 0%, rgba(212,175,104,0.08) 50%, rgba(212,175,104,0.03) 100%)' }}>
        <div className="flex items-center justify-center gap-6 flex-wrap">
          <div className="h-px w-16 hidden md:block" style={{ background: 'linear-gradient(90deg, transparent, #d4af68)' }} />
          <p className="text-[#d4af68] tracking-[0.5em] text-xs">SAVE THE DATE</p>
          <div className="w-1.5 h-1.5 rounded-full bg-[#d4af68]/40" />
          <p className="text-white/70 tracking-[0.3em] text-sm font-serif">30 DECEMBER 2026</p>
          <div className="w-1.5 h-1.5 rounded-full bg-[#d4af68]/40" />
          <p className="text-white/70 tracking-[0.3em] text-xs">COLOMBO, SRI LANKA</p>
          <div className="h-px w-16 hidden md:block" style={{ background: 'linear-gradient(90deg, #d4af68, transparent)' }} />
        </div>
      </section>


      {/* About AGM */}
      <section id="details" className="relative py-20 md:py-32 px-6 md:px-20 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,104,0.4))' }} />
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[#d4af68] tracking-[0.5em] text-[10px] mb-8">A MESSAGE FROM THE ORGANIZATION</p>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}
            className="section-title font-serif text-5xl md:text-7xl font-light leading-tight mb-6"
          >
            A New Chapter of
            <span className="block text-[#d4af68] italic"> Excellence</span>
          </motion.h2>
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-px mx-auto mb-12" style={{ background: 'linear-gradient(90deg, transparent, #d4af68, transparent)' }}
          />
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/75 text-base md:text-lg leading-8 md:leading-9 max-w-3xl mx-auto font-light"
          >
            Aradhana Digital Invitation PVT Limited warmly welcomes you to its Annual General Meeting 2026.
            This gathering provides an opportunity to reflect on our achievements, review our progress and discuss our future direction.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/65 text-base md:text-lg leading-8 md:leading-9 max-w-3xl mx-auto mt-6 font-light"
          >
            Together, we look forward to building stronger partnerships, embracing new opportunities and creating a successful future.
          </motion.p>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{title:'Vision',desc:'Building a progressive and innovative future for all stakeholders.'},{title:'Excellence',desc:'Striving for quality, creativity and excellence in everything we do.'},{title:'Growth',desc:'Creating opportunities for sustainable and meaningful growth.'}].map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative p-8 md:p-10 border border-white/10 hover:border-[#d4af68]/50 transition-all duration-500 text-center overflow-hidden rounded-2xl"
                style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))' }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,104,0.06) 0%, transparent 70%)' }} />
                <div className="w-8 h-px mx-auto mb-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af68, transparent)' }} />
                <h3 className="text-[#d4af68] font-serif text-2xl mb-4 tracking-wide">{card.title}</h3>
                <p className="text-white/70 text-sm leading-7">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* AGM Agenda */}
      <section id="agenda" className="py-20 md:py-32 px-6 md:px-20 text-center" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[#d4af68] tracking-[0.5em] text-[10px] mb-6">THE MEETING</p>
            <h2 className="section-title font-serif text-5xl md:text-7xl font-light mb-4">
              Meeting <span className="text-[#d4af68] italic">Agenda</span>
            </h2>
            <p className="text-white/65 text-sm mb-12 md:mb-16 tracking-wide">Key matters planned for the Annual General Meeting 2026.</p>
          </motion.div>
          <div className="space-y-3">
            {[
              { number: '01', title: 'Opening & Welcome', description: 'Welcome address and opening remarks.' },
              { number: '02', title: "Chairman's Address", description: 'Opening address by the Chairman.' },
              { number: '03', title: 'Annual Performance Review', description: 'Review of company achievements and progress.' },
              { number: '04', title: 'Financial Statements', description: 'Presentation and review of financial reports.' },
              { number: '05', title: 'Future Plans & Strategy', description: 'Discussion of future opportunities and objectives.' },
              { number: '06', title: 'Questions & Discussions', description: 'Open discussion and shareholder participation.' },
              { number: '07', title: 'Closing Remarks', description: 'Final remarks and conclusion of the meeting.' }
            ].map((item, i) => (
              <motion.div key={item.number}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col items-center gap-3 p-6 md:p-8 border border-white/10 hover:border-[#d4af68]/35 transition-all duration-400 text-center rounded-xl"
                style={{ background: 'rgba(255,255,255,0.01)' }}
              >
                <span className="font-serif text-2xl md:text-3xl text-[#d4af68]/75 group-hover:text-[#d4af68] transition-colors duration-300">{item.number}</span>
                <div className="w-10 h-px shrink-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,104,0.5), transparent)' }} />
                <div>
                  <h3 className="text-white text-base md:text-lg tracking-wide">{item.title}</h3>
                  <p className="text-white/70 text-sm mt-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Countdown */}
      <section id="countdown" className="relative py-20 md:py-32 px-6 text-center overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,104,0.04) 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[#d4af68] tracking-[0.5em] text-[10px] mb-6">THE COUNTDOWN BEGINS</p>
            <h2 className="section-title font-serif text-5xl md:text-7xl font-light mb-4">
              Until We <span className="text-[#d4af68] italic">Meet</span>
            </h2>
            <p className="text-white/65 text-sm mb-12 md:mb-16">Counting down to our Annual General Meeting 2026.</p>
          </motion.div>
          {eventStarted ? (
            <motion.h3 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-3xl text-[#d4af68] font-serif">The Event Has Started!</motion.h3>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[{label:'DAYS',value:timeLeft.days},{label:'HOURS',value:timeLeft.hours},{label:'MINUTES',value:timeLeft.minutes},{label:'SECONDS',value:timeLeft.seconds}].map((item, i) => (
                <motion.div key={item.label}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative p-8 md:p-10 border border-white/10 overflow-hidden group rounded-2xl"
                  style={{ background: 'rgba(212,175,104,0.03)' }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,104,0.08) 0%, transparent 70%)' }} />
                  <p className="font-serif text-5xl md:text-7xl text-[#d4af68] relative z-10">{String(item.value).padStart(2,'0')}</p>
                  <p className="text-white/70 text-[9px] tracking-[0.4em] mt-4 relative z-10">{item.label}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>



      {/* Location */}
      <section id="location" className="py-20 md:py-32 px-6 md:px-20 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[#d4af68] tracking-[0.5em] text-[10px] mb-6">JOIN US</p>
            <h2 className="section-title font-serif text-5xl md:text-7xl font-light mb-4">
              Event <span className="text-[#d4af68] italic">Location</span>
            </h2>
            <p className="text-white/65 text-sm mb-12 md:mb-16">We look forward to welcoming you.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="border border-white/10 p-8 md:p-12 text-center flex flex-col items-center justify-between rounded-2xl"
              style={{ background: 'rgba(212,175,104,0.03)' }}
            >
              <div>
                <div className="w-12 h-12 border border-[#d4af68]/40 rounded-full flex items-center justify-center mb-8 mx-auto">
                  <MapPin size={18} className="text-[#d4af68]" />
                </div>
                <p className="text-white/70 text-[9px] tracking-[0.4em] mb-4">EVENT DESTINATION</p>
                <h3 className="font-serif text-5xl text-white mb-2">Colombo</h3>
                <p className="text-[#d4af68] tracking-[0.4em] text-xs">SRI LANKA</p>
                <div className="w-full h-px my-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,104,0.4), transparent)' }} />
                <div className="flex flex-col items-center gap-3">
                  <CalendarDays size={16} className="text-[#d4af68]" />
                  <div>
                    <p className="text-white/70 text-[9px] tracking-[0.3em]">EVENT DATE</p>
                    <p className="text-white text-sm tracking-wide">30 December 2026</p>
                  </div>
                </div>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=Colombo%2C+Sri+Lanka" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 mt-10 px-8 py-4 text-[#0b1425] text-[10px] tracking-[0.3em] font-semibold transition-all duration-300 hover:gap-5 rounded-lg"
                style={{ background: 'linear-gradient(135deg, #d4af68, #f0d898)' }}
              >
                VIEW ON GOOGLE MAPS
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="w-full h-[400px] md:h-auto min-h-[400px] border border-white/10 overflow-hidden rounded-2xl"
            >
              <iframe title="Colombo Sri Lanka Map"
                src="https://maps.google.com/maps?q=Colombo%2C%20Sri%20Lanka&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%" height="100%" style={{ border: 0, filter: 'grayscale(30%) contrast(1.1)' }} loading="lazy" allowFullScreen
              />
            </motion.div>
          </div>
        </div>
      </section>


{/* RSVP */}
<section id="rsvp" className="relative py-20 md:py-32 px-6 md:px-20 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,104,0.04) 0%, transparent 70%)' }} />
  </div>
  <div className="max-w-2xl mx-auto relative z-10">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <p className="text-[#d6b875] text-[10px] tracking-[0.5em] mb-6">KINDLY RESPOND</p>
      <h2 className="section-title font-serif text-5xl md:text-6xl font-light mb-4">
        Confirm Your <span className="text-[#d6b875] italic">Attendance</span>
      </h2>
      <div className="w-24 h-px mx-auto mb-8" style={{ background: 'linear-gradient(90deg, transparent, #d6b875, transparent)' }} />
      <p className="text-white/70 mb-14 leading-7 text-sm">We look forward to welcoming you to the Annual General Meeting of Aradhana Digital Invitation PVT Limited.</p>
    </motion.div>
    <motion.form
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        const attendance = formData.get('attendance');
        const message = formData.get('message');
        const whatsappMessage = `AGM 2026 - RSVP CONFIRMATION\n\nName: ${name}\nEmail: ${email}\nAttendance: ${attendance}\nAdditional Message: ${message || 'None'}\n\nEvent: Annual General Meeting 2026\nDate: 30 December 2026\nOrganization: Aradhana Digital Invitation PVT Limited`;
        window.open(`https://wa.me/94707937390?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
      }}
      className="text-center space-y-5"
    >
      {[{label:'Full Name',type:'text',name:'name',placeholder:'Enter your full name'},{label:'Email Address',type:'email',name:'email',placeholder:'Enter your email address'}].map(field => (
        <div key={field.name}>
          <label className="block text-[10px] tracking-[0.3em] text-white/75 mb-2">{field.label.toUpperCase()}</label>
          <input type={field.type} name={field.name} required placeholder={field.placeholder}
            className="w-full px-5 py-4 text-white text-sm placeholder:text-white/50 outline-none transition-all duration-300 border-b border-white/10 focus:border-[#d6b875]"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          />
        </div>
      ))}
      <div>
        <label className="block text-[10px] tracking-[0.3em] text-white/75 mb-2">ATTENDANCE CONFIRMATION</label>
        <select name="attendance" required defaultValue=""
          className="w-full px-5 py-4 text-white text-sm placeholder:text-white/50 outline-none transition-all duration-300 border-b border-white/10 focus:border-[#d6b875]"
          style={{ background: 'rgba(15,30,56,0.9)' }}
        >
          <option value="" disabled>Select your response</option>
          <option value="Attending">Yes, I will attend</option>
          <option value="Not Attending">Sorry, I cannot attend</option>
        </select>
      </div>
      <div>
        <label className="block text-[10px] tracking-[0.3em] text-white/75 mb-2">ADDITIONAL MESSAGE (OPTIONAL)</label>
        <textarea name="message" rows={4} placeholder="Write your message..."
          className="w-full px-5 py-4 text-white text-sm outline-none transition-all duration-300 border-b border-white/10 focus:border-[#d6b875] resize-none"
          style={{ background: 'rgba(255,255,255,0.03)' }}
        />
      </div>
      <button type="submit"
        className="w-full py-5 text-[#060d1a] text-[10px] tracking-[0.4em] font-semibold transition-all duration-300 hover:opacity-90 mt-4"
        style={{ background: 'linear-gradient(135deg, #d4af68, #f0d898)' }}
      >
        SUBMIT RSVP VIA WHATSAPP
      </button>
    </motion.form>
  </div>
</section>





      
<footer className="relative z-10 px-6 md:px-20 py-16" style={{ background: 'rgba(3,7,14,0.95)', borderTop: '1px solid rgba(212,175,104,0.1)' }}>
  <div className="max-w-6xl mx-auto text-center">
    <div className="text-center mb-14">
      <h2 className="font-serif text-4xl text-[#d6b875] tracking-[0.3em]">ARADHANA</h2>
      <p className="text-[9px] tracking-[0.5em] text-white/60 mt-2">DIGITAL INVITATION PVT LIMITED</p>
      <div className="w-16 h-px mx-auto mt-6" style={{ background: 'linear-gradient(90deg, transparent, #d6b875, transparent)' }} />
    </div>
    <div className="grid md:grid-cols-3 gap-12 text-center">
      <div>
        <p className="text-white/70 text-sm leading-7">Creating memorable digital experiences for meaningful corporate and personal occasions.</p>
      </div>
      <div className="text-center">
        <h3 className="text-[#d6b875] text-[9px] tracking-[0.4em] mb-6">QUICK LINKS</h3>
        <div className="flex flex-col gap-1 text-sm text-white/70">
          {[['About AGM','#details'],['Agenda','#agenda'],['Location','#location'],['RSVP','#rsvp']].map(([l,h]) => (
            <a key={l} href={h} className="py-3 hover:text-[#d6b875] transition-colors duration-300">{l}</a>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-[#d6b875] text-[9px] tracking-[0.4em] mb-6">EVENT INFORMATION</h3>
        <div className="space-y-3 text-sm text-white/70">
          <p>Annual General Meeting 2026</p>
          <p>30 December 2026</p>
          <p>Colombo, Sri Lanka</p>
          <a href="https://wa.me/94707937390" target="_blank" rel="noreferrer" className="inline-block py-3 text-[#d6b875] hover:text-white transition-colors duration-300">Contact via WhatsApp</a>
        </div>
      </div>
    </div>
    <div className="border-t border-white/5 mt-14 pt-8 flex flex-col md:flex-row justify-between gap-4 text-[10px] text-white/55 text-center">
      <p>© 2026 Aradhana Digital Invitation PVT Limited. All Rights Reserved.</p>
      <p>Designed with Excellence.</p>
    </div>
    <a
      href="tel:+94707937390"
      className="block mt-6 text-[11px] tracking-[0.2em] text-[#d6b875] hover:text-white transition-colors duration-300"
    >
      +94707937390
    </a>
  </div>
</footer>


    </main>
    </>
  )
}

export default App
