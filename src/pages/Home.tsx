import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Users, Building2, Award, Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { COURSES, TUTORS, PARTNERS } from '../constants';
import CourseCard from '../components/CourseCard';
import { Course } from '../types';

interface HomeProps {
  onAddToCart: (course: Course) => void;
  cart: Course[];
  onOpenLead: () => void;
}

export default function Home({ onAddToCart, cart, onOpenLead }: HomeProps) {
  const isInCart = (id: string) => cart.some(item => item.id === id);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-emerald-50 rounded-full blur-3xl opacity-50" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold mb-6">
                🚀 Next Batch Starts April 1st
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
                Become an <span className="text-emerald-600">AI Engineer</span> with Industry-Led Training
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Master Data Science, Machine Learning, and Generative AI with mentors from IIT, IIM, and top tech giants. Build real-world projects and launch your career in the AI era.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/courses"
                  className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all text-center"
                >
                  Explore Courses
                </Link>
                <button 
                  onClick={onOpenLead}
                  className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border-2 border-slate-100 hover:border-emerald-200 hover:bg-slate-50 transition-all text-center flex items-center justify-center gap-2"
                >
                  Book a Call
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            <div className="mt-16 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[10, 22, 35, 48].map(i => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`} 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    alt="Student"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-slate-500 font-medium">Trusted by thousands</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
            Our Alumni Work At
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {PARTNERS.map((logo, i) => (
              <img key={i} src={logo} alt="Partner" className="h-6 lg:h-8" />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Why Choose Quantara?</h2>
            <p className="text-slate-500 text-lg">We bridge the gap between academic theory and industry reality with a curriculum designed for the future.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: BrainCircuit, title: 'Industry-Led Curriculum', desc: 'Learn what companies actually use. Our syllabus is updated quarterly by industry experts.' },
              { icon: Users, title: '1-on-1 Mentorship', desc: 'Get personalized guidance from mentors working at top tech companies like Google and Amazon.' },
              { icon: Award, title: 'Real-World Projects', desc: 'Build a portfolio of 10+ industry-grade projects that prove your skills to recruiters.' }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6">
                  <feature.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Flagship Programs</h2>
              <p className="text-slate-500">Choose a path that fits your career goals. From fundamentals to advanced engineering.</p>
            </div>
            <Link to="/courses" className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Courses <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COURSES.map(course => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onAddToCart={onAddToCart} 
                isInCart={isInCart(course.id)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tutor Profiles */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Learn From Industry Experts</h2>
            <p className="text-slate-500 text-lg">Our instructors come from top institutions such as IIT and IIM and have worked in leading global technology companies.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {TUTORS.map(tutor => (
              <div key={tutor.id} className="group text-center">
                <div className="aspect-square rounded-3xl overflow-hidden mb-8 bg-slate-100 shadow-xl shadow-slate-200/50 relative">
                  <img 
                    src={tutor.image} 
                    alt={tutor.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tutor.name)}&background=10b981&color=fff&size=512`;
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{tutor.name}</h3>
                <p className="text-emerald-600 font-bold mb-3">{tutor.designation}</p>
                <div className="inline-flex items-center px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full mb-4">
                  {tutor.education}
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {tutor.previousCompanies.map(company => (
                    <span key={company} className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 bg-slate-50 rounded border border-slate-100">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">What Our Students Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: 'Amit Patel', role: 'Data Scientist at Amazon', text: 'Quantara changed my career trajectory. The hands-on projects and the mentorship from IIT alumni were exactly what I needed to crack the interview.' },
              { name: 'Priya Sundaram', role: 'AI Engineer at Microsoft', text: 'The AI Engineering program is intense but incredibly rewarding. I learned more in 8 months than I did in my entire undergraduate degree.' }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10">
                <Quote className="w-10 h-10 text-emerald-500 mb-6 opacity-50" />
                <p className="text-xl text-slate-300 mb-8 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center font-bold text-emerald-500">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-600 rounded-[3rem] p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-12 text-white overflow-hidden relative">
            <div className="absolute right-0 bottom-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
            
            <div className="flex-1 text-center lg:text-left relative">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">Hire AI Talent or Build AI Solutions</h2>
              <p className="text-emerald-50 text-lg mb-10 max-w-xl">We collaborate with startups and enterprises to provide AI solutions and trained talent. Let's build the future together.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link to="/corporate" className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-all">
                  Partner With Us
                </Link>
                <button onClick={onOpenLead} className="px-8 py-4 bg-emerald-700 text-white font-bold rounded-xl hover:bg-emerald-800 transition-all">
                  Book a Consultation
                </button>
              </div>
            </div>
            <div className="flex-shrink-0 relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 bg-white/10 rounded-full flex items-center justify-center">
                <Building2 className="w-32 h-32 lg:w-40 h-40 text-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <BrainCircuit className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-slate-900">Quantara</span>
              </Link>
              <p className="text-slate-500 max-w-sm mb-8">
                Empowering the next generation of AI and Data Science leaders through industry-led training and mentorship.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Programs</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link to="/courses" className="hover:text-emerald-600">Data Science</Link></li>
                <li><Link to="/courses" className="hover:text-emerald-600">Machine Learning</Link></li>
                <li><Link to="/courses" className="hover:text-emerald-600">AI Engineering</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link to="/" className="hover:text-emerald-600">About Us</Link></li>
                <li><Link to="/corporate" className="hover:text-emerald-600">Corporate</Link></li>
                <li><button onClick={onOpenLead} className="hover:text-emerald-600">Contact</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
            <p>© 2026 Quantara AI Academy. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-600">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
