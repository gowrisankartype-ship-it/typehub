/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Award, 
  MapPin, 
  Phone, 
  Users, 
  CheckCircle, 
  BookOpen, 
  Monitor, 
  Printer, 
  Layers, 
  Globe, 
  CreditCard, 
  FileText, 
  ShieldCheck,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Clock,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=1920",
  typewriter: "https://i.ibb.co/ccM0LDj7/image.png",
  computer: "https://i.ibb.co/ym0WVdsW/image.png",
  lab: "https://i.ibb.co/fdH6n9Dn/image.png",
  printing: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
  service: "https://images.unsplash.com/photo-1454165833767-027ff390214a?auto=format&fit=crop&q=80&w=800"
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/suport@web3forms.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error("Form submission failed");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Courses', href: '#courses' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-black font-sans text-slate-100 scroll-smooth">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-black/90 shadow-md border-b border-slate-800 backdrop-blur-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-lg">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h1 className={`text-lg font-bold leading-none ${scrolled ? 'text-white' : 'text-slate-100'}`}>
                GOWRISANKAR
              </h1>
              <p className={`text-[10px] font-medium tracking-widest uppercase ${scrolled ? 'text-slate-400' : 'text-slate-300'}`}>
                Type Institute
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  scrolled ? 'text-slate-300' : 'text-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform active:scale-95 hover:bg-secondary">
              Join Now
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="rounded-lg p-2 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={`h-6 w-6 ${scrolled ? 'text-white' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${scrolled ? 'text-white' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-slate-900 p-4 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-slate-300 active:text-primary"
                  >
                    {link.name}
                  </a>
                ))}
                <button className="w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg">
                  Contact Us
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <img 
              src={IMAGES.hero} 
              alt="Background" 
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-black/40" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center md:text-left lg:max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block rounded-full bg-accent/20 px-4 py-1 text-sm font-semibold text-accent backdrop-blur-sm">
                  Government Recognised Institute
                </span>
                <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                  Build Your Career <br />
                  <span className="text-accent underline decoration-accent/30 underline-offset-8">With Skills</span>
                </h2>
                <p className="mt-6 text-lg text-slate-100/90 leading-relaxed max-w-xl">
                  Expert training in Govt. Certified Typewriting, Shorthand, and Computer Applications. We prepare you for government exams and professional excellence.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <button className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-primary shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl">
                    Join Today <ChevronRight className="h-5 w-5" />
                  </button>
                  <button className="rounded-full bg-primary/20 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md border border-white/30 transition-all hover:bg-primary/40">
                    Our Programes
                  </button>
                </div>
                
                <div className="mt-12 flex flex-wrap justify-center md:justify-start gap-8 border-t border-white/20 pt-8">
                  <div className="flex items-center gap-3 text-white/90">
                    <Users className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">Experienced Faculty</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <Award className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">Govt. Recognised</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <Briefcase className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">Placement Support</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 text-white/60">
            <span className="text-[10px] font-bold tracking-widest uppercase">Scroll</span>
            <div className="h-6 w-[1.5px] bg-white/40" />
          </div>
        </section>

        {/* Features / Statistics */}
        <section className="bg-black py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { icon: Award, label: "Govt Certified", desc: "Recognised Authority" },
                { icon: Users, label: "1000+ Students", desc: "Successfully Trained" },
                { icon: Clock, label: "Flexible Batch", desc: "Convenient Timings" },
                { icon: Briefcase, label: "Placement", desc: "Career Opportunities" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-primary transition-colors hover:bg-primary hover:text-white">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-bold text-white">{item.label}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-24 relative overflow-hidden bg-black">
          <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-slate-900/40 skew-x-12" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl underline decoration-primary/20 decoration-4 underline-offset-8">
                Our Training Programs
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
                Choose from our wide range of government-certified courses designed to make you industry-ready.
              </p>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {[
                {
                  title: "Typewriting & Shorthand",
                  level: "Govt. Certified",
                  desc: "Master English & Telugu typing. Junior, Lower, Higher & High-Speed levels available.",
                  image: IMAGES.typewriter,
                  features: ["Typewriter Mastery", "Govt. Exam Prep", "Speed Building"],
                  color: "bg-blue-600"
                },
                {
                  title: "Computer Basics",
                  level: "MS Office",
                  desc: "Become proficient in MS Word, Excel, and PowerPoint for document creation & analysis.",
                  image: IMAGES.computer,
                  features: ["MS Word Basics", "Excel Spreadsheets", "Professional PPT"],
                  color: "bg-indigo-600"
                },
                {
                  title: "Computer Applications",
                  level: "DCA Program",
                  desc: "A comprehensive course covering Networking, DTP, Desktop Properties, and advanced Office works.",
                  image: IMAGES.lab,
                  features: ["DCA Certification", "Networking Basics", "DTP & Printing"],
                  color: "bg-violet-600"
                }
              ].map((course, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/40"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={course.image} 
                      alt={course.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${course.color}`}>
                        {course.level}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-slate-400 leading-relaxed">
                      {course.desc}
                    </p>
                    <ul className="mt-6 flex flex-col gap-2">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-slate-800">
                      <button className="flex items-center gap-2 font-bold text-primary active:scale-95">
                        Enroll Now <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-black">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl underline decoration-primary/20 decoration-4 underline-offset-8">
                Institute Life
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
                A glimpse into our training environment and student success.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {[
                "https://i.ibb.co/Gf7W6XzC/image.png",
                "https://i.ibb.co/MD65bPK4/image.png",
                "https://i.ibb.co/r2WkkGcV/image.png",
                "https://i.ibb.co/5hBXx5nY/image.png",
                "https://i.ibb.co/BVVxQjdn/image.png"
              ].map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="relative aspect-square overflow-hidden rounded-2xl shadow-lg border border-slate-800"
                >
                  <img 
                    src={img} 
                    alt={`Gallery ${i}`} 
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity hover:opacity-100" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-primary py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-end">
              <div className="max-w-2xl text-center md:text-left">
                <h2 className="text-3xl font-extrabold sm:text-4xl">A Full Range of Services</h2>
                <p className="mt-4 text-primary-foreground/80">
                  Apart from education, we provide professional document and online services for your convenience.
                </p>
              </div>
              <div className="hidden h-1 w-20 bg-accent md:block mb-4" />
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Printer, title: "Xerox & Prints", desc: "Colour & B/W, Online/WhatsApp Printing service." },
                { icon: Layers, title: "DTP Works", desc: "Professional document creation and design services." },
                { icon: Globe, title: "Online Telugu Typing", desc: "Fast and accurate typing service in Telugu language." },
                { icon: CreditCard, title: "CSC Center", desc: "Aadhaar, PAN Card, and Bill Payments support." },
                { icon: FileText, title: "Spiral Binding", desc: "Lamination and Spiral Binding to protect your documents." },
                { icon: ShieldCheck, title: "Online Services", desc: "Hall tickets, Online applications, and government services." },
              ].map((service, i) => (
                <div 
                  key={i} 
                  className="group relative rounded-2xl bg-white/10 p-8 backdrop-blur-sm transition-all hover:bg-white/20 border border-white/10"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-accent p-3 text-primary shadow-lg shadow-black/10">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-primary-foreground/70 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Contact Section */}
        <section id="contact" className="bg-black py-24 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid gap-16 lg:grid-cols-2">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl font-extrabold text-white tracking-tight">Visit Us Today</h2>
                  <p className="mt-4 text-lg text-slate-400">
                    Join Gowrisankar Type Institute and start your journey towards a successful career.
                  </p>

                  <div className="mt-10 space-y-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 shadow-md text-primary border border-slate-800">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Head Office (Kakinada)</h4>
                        <p className="mt-1 text-slate-400">
                          6-8-664, Larikada Vari Street,<br />
                          Jagannaikpur, Kakinada - 533001
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 shadow-md text-primary border border-slate-800">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Branch Office</h4>
                        <p className="mt-1 text-slate-400">
                          D.no. 57-3-44, Venu Vari Veedhi,<br />
                          Jagannadhapuram, Kakinada
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 shadow-md text-primary border border-slate-800">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Call Us</h4>
                        <p className="mt-1 font-semibold text-primary text-lg">
                          99666 69797 | 99666 62088
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 shadow-md text-primary border border-slate-800">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Work Hours</h4>
                        <p className="mt-1 text-slate-400">
                          <span className="block font-medium text-slate-200">Morning Batch:</span>
                          07:00 AM – 12:00 PM
                        </p>
                        <p className="mt-2 text-slate-400">
                          <span className="block font-medium text-slate-200">Evening Batch:</span>
                          03:00 PM – 08:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="rounded-3xl bg-slate-900 p-8 shadow-2xl shadow-black/50 border border-slate-800"
                >
                  <h3 className="text-xl font-bold text-white">Send Enquiry</h3>
                  {isSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-green-500 mb-4">
                        <CheckCircle className="h-10 w-10" />
                      </div>
                      <h4 className="text-xl font-bold text-white">Application Sent!</h4>
                      <p className="mt-2 text-slate-400">Thank you for your interest. We'll contact you shortly.</p>
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="mt-8 text-sm font-semibold text-primary hover:underline"
                      >
                        Send another application
                      </button>
                    </motion.div>
                  ) : (
                    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                      {/* FormSubmit Configuration */}
                      <input type="text" name="_honey" className="hidden" />
                      <input type="hidden" name="_captcha" value="false" />
                      <input type="hidden" name="_subject" value="New Institute Enquiry" />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Name</label>
                          <input 
                            required
                            name="name"
                            type="text" 
                            className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white" 
                            placeholder="Enter your name" 
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</label>
                          <input 
                            required
                            name="phone"
                            type="tel" 
                            className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white" 
                            placeholder="Enter phone number" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Course Interest</label>
                        <select 
                          name="course"
                          className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white"
                        >
                          <option className="bg-slate-900">Choose a Course</option>
                          <option className="bg-slate-900">Govt. Typewriting</option>
                          <option className="bg-slate-900">Shorthand</option>
                          <option className="bg-slate-900">Computer Basics</option>
                          <option className="bg-slate-900">DCA Program</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                        <textarea 
                          name="message"
                          rows={4} 
                          className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white" 
                          placeholder="How can we help you?" 
                        />
                      </div>
                      <button 
                        disabled={isSubmitting}
                        className="w-full rounded-xl bg-primary py-4 font-bold text-white shadow-lg transition-all active:scale-95 hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Sending...
                          </>
                        ) : "Send Application"}
                      </button>
                    </form>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 pt-16 pb-8 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 text-white">
                <Award className="h-7 w-7 text-accent" />
                <span className="text-2xl font-bold tracking-tight">GOWRISANKAR</span>
              </div>
              <p className="mt-4 max-w-sm">
                Providing quality education and government recognized training in Kakinada since 20XX. Empowerment through skills is our mission.
              </p>
              <div className="mt-8 flex gap-4">
                {/* Social icons could go here */}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
                <li><a href="#courses" className="hover:text-accent transition-colors">Courses Offered</a></li>
                <li><a href="#gallery" className="hover:text-accent transition-colors">Gallery</a></li>
                <li><a href="#services" className="hover:text-accent transition-colors">Institute Services</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white">Our Courses</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li>English Typewriting</li>
                <li>Telugu Typewriting</li>
                <li>Shorthand Courses</li>
                <li>Desktop Publishing (DTP)</li>
                <li>DCA Certification</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 border-t border-slate-800 pt-8 text-center text-xs">
            <p>© {new Date().getFullYear()} Gowrisankar Type Institute. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919966669797"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-8 w-8" />
      </a>
    </div>
  );
}
