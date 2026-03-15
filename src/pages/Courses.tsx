import React from 'react';
import { Search, Filter } from 'lucide-react';
import { COURSES } from '../constants';
import CourseCard from '../components/CourseCard';
import { Course } from '../types';

interface CoursesProps {
  onAddToCart: (course: Course) => void;
  cart: Course[];
}

export default function Courses({ onAddToCart, cart }: CoursesProps) {
  const [search, setSearch] = React.useState('');
  const [level, setLevel] = React.useState('All');

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(search.toLowerCase()) || 
                         course.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = level === 'All' || course.level === level;
    return matchesSearch && matchesLevel;
  });

  const isInCart = (id: string) => cart.some(item => item.id === id);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Explore Our Programs</h1>
          <p className="text-slate-500 text-lg">Find the perfect course to accelerate your career in AI and Data Science.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Search courses..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <select 
                className="pl-10 pr-8 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
                value={level}
                onChange={e => setLevel(e.target.value)}
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onAddToCart={onAddToCart} 
                isInCart={isInCart(course.id)} 
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-slate-500 text-lg">No courses found matching your criteria.</p>
            <button 
              onClick={() => { setSearch(''); setLevel('All'); }}
              className="mt-4 text-emerald-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
