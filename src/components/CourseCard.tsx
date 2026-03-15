import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, BarChart, ArrowRight, Plus, Check } from 'lucide-react';
import { Course } from '../types';
import { cn } from '../lib/utils';

interface CourseCardProps {
  course: Course;
  onAddToCart: (course: Course) => void;
  isInCart: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onAddToCart, isInCart }) => {
  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
      <div className="aspect-[16/9] relative overflow-hidden bg-slate-100">
        <img 
          src={`https://picsum.photos/seed/${course.id}/800/450`} 
          alt={course.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
            course.level === 'Beginner' ? "bg-emerald-100 text-emerald-700" :
            course.level === 'Intermediate' ? "bg-blue-100 text-blue-700" :
            "bg-purple-100 text-purple-700"
          )}>
            {course.level}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </div>
          <div className="flex items-center gap-1">
            <BarChart className="w-3.5 h-3.5" />
            {course.modules.length} Modules
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {course.name}
        </h3>
        
        <p className="text-slate-500 text-sm line-clamp-2 mb-6">
          {course.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {course.tools.slice(0, 3).map(tool => (
            <span key={tool} className="px-2 py-1 bg-slate-50 text-slate-600 text-[10px] font-medium rounded border border-slate-100">
              {tool}
            </span>
          ))}
          {course.tools.length > 3 && (
            <span className="px-2 py-1 bg-slate-50 text-slate-400 text-[10px] font-medium rounded">
              +{course.tools.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link 
            to={`/courses/${course.id}`}
            className="flex-1 py-2.5 text-center text-sm font-semibold text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Details
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button 
            onClick={() => onAddToCart(course)}
            disabled={isInCart}
            className={cn(
              "p-2.5 rounded-lg transition-all",
              isInCart 
                ? "bg-emerald-100 text-emerald-600 cursor-default" 
                : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-100"
            )}
          >
            {isInCart ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
