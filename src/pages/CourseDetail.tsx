import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, BarChart, CheckCircle2, ArrowLeft, Plus, Check, PhoneCall } from 'lucide-react';
import { COURSES } from '../constants';
import { Course } from '../types';
import { cn } from '../lib/utils';

interface CourseDetailProps {
  onAddToCart: (course: Course) => void;
  cart: Course[];
  onOpenLead: () => void;
}

export default function CourseDetail({ onAddToCart, cart, onOpenLead }: CourseDetailProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Course not found</h2>
        <Link to="/courses" className="text-emerald-600 font-bold">Back to Courses</Link>
      </div>
    );
  }

  const isInCart = cart.some(item => item.id === course.id);

  return (
    <div className="pt-20 pb-24">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6 inline-block">
                {course.level} Level
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">{course.name}</h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                {course.fullDescription}
              </p>
              
              <div className="flex flex-wrap gap-6 mb-10">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-300 font-medium">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-300 font-medium">{course.modules.length} Modules</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onAddToCart(course)}
                  disabled={isInCart}
                  className={cn(
                    "px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2",
                    isInCart 
                      ? "bg-emerald-500/20 text-emerald-400 cursor-default" 
                      : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-900/20"
                  )}
                >
                  {isInCart ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  {isInCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
                <button 
                  onClick={onOpenLead}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition-all flex items-center gap-2"
                >
                  <PhoneCall className="w-5 h-5" />
                  Request a Call
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src={`https://picsum.photos/seed/${course.id}/1200/675`} 
                  alt={course.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 p-6 rounded-2xl shadow-xl hidden sm:block">
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Course Fee</p>
                <p className="text-3xl font-bold">${course.price}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Curriculum */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module, i) => (
                    <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-emerald-600 shadow-sm flex-shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-lg font-semibold text-slate-800">{module}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Industry Projects</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {course.projects.map((project, i) => (
                    <div key={i} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{project}</h3>
                      <p className="text-slate-500 text-sm">Real-world application of the skills learned in this module.</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-12">
              {/* Tools */}
              <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Tools You'll Master</h3>
                <div className="flex flex-wrap gap-3">
                  {course.tools.map(tool => (
                    <span key={tool} className="px-4 py-2 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 shadow-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="p-8 bg-emerald-600 rounded-[2rem] text-white">
                <h3 className="text-xl font-bold mb-6">Learning Outcomes</h3>
                <ul className="space-y-4">
                  {course.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-300 flex-shrink-0 mt-1" />
                      <span className="text-emerald-50 font-medium">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Career */}
              <div className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Career Opportunities</h3>
                <p className="text-slate-500 mb-6">Graduates of this program typically find roles such as:</p>
                <div className="space-y-2">
                  {['AI Research Scientist', 'Machine Learning Engineer', 'Data Architect', 'NLP Specialist'].map(role => (
                    <div key={role} className="flex items-center gap-2 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
