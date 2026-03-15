import React from 'react';
import { Building2, Users, Rocket, ArrowRight, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import { FOUNDERS, PARTNERS } from '../constants';

interface CorporateProps {
  onOpenLead: () => void;
}

export default function Corporate({ onOpenLead }: CorporateProps) {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/10 blur-[120px] -translate-y-1/2 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              Hire AI Talent or <span className="text-emerald-500">Build AI Solutions</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Quantara partners with enterprises to provide top-tier AI talent and end-to-end AI solution development. Leverage our expertise to stay ahead in the AI revolution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onOpenLead}
                className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20"
              >
                Partner With Us
              </button>
              <button 
                onClick={onOpenLead}
                className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
              >
                Hire Our Students
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: Users, 
                title: 'Hire Trained Talent', 
                desc: 'Access our pool of pre-vetted AI and Data Science graduates ready to hit the ground running.' 
              },
              { 
                icon: Rocket, 
                title: 'Outsource AI Projects', 
                desc: 'Our expert team builds custom AI solutions, from predictive models to Generative AI applications.' 
              },
              { 
                icon: Building2, 
                title: 'Corporate Training', 
                desc: 'Upskill your workforce with customized AI and Data Science training programs tailored to your industry.' 
              }
            ].map((service, i) => (
              <div key={i} className="group p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-all">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8">{service.desc}</p>
                <button 
                  onClick={onOpenLead}
                  className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Leadership Team</h2>
            <p className="text-slate-500 text-lg">Founded by professionals with experience from IIT, IIM, and leading technology companies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {FOUNDERS.map((founder, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-8 items-center sm:items-start bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100">
                  <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{founder.name}</h3>
                  <p className="text-emerald-600 font-semibold text-sm mb-4">{founder.role}</p>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">{founder.education}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{founder.background}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-8">Why Enterprises Trust Quantara</h2>
                <div className="space-y-6">
                  {[
                    { icon: ShieldCheck, title: 'Rigorous Vetting', text: 'Our students undergo 500+ hours of training and multiple assessments.' },
                    { icon: Globe, title: 'Global Standards', text: 'Curriculum aligned with global AI standards and industry best practices.' },
                    { icon: CheckCircle2, title: 'Proven Track Record', text: 'Successfully delivered AI solutions for startups and Fortune 500 companies.' }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">{item.title}</h4>
                        <p className="text-slate-400 text-sm">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {PARTNERS.slice(0, 4).map((logo, i) => (
                  <div key={i} className="bg-white/5 p-8 rounded-2xl flex items-center justify-center grayscale opacity-50">
                    <img src={logo} alt="Partner" className="h-6" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8">Ready to Transform Your Business?</h2>
          <button 
            onClick={onOpenLead}
            className="px-10 py-5 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200"
          >
            Start a Conversation
          </button>
        </div>
      </section>
    </div>
  );
}
