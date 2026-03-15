/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import LeadForm from './components/LeadForm';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Corporate from './pages/Corporate';
import { Course } from './types';

export default function App() {
  const [cart, setCart] = useState<Course[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLeadOpen, setIsLeadOpen] = useState(false);
  const [leadType, setLeadType] = useState<'Student' | 'Corporate'>('Student');
  const [selectedCourse, setSelectedCourse] = useState('');

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('quantara_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('quantara_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (course: Course) => {
    if (!cart.find(item => item.id === course.id)) {
      setCart([...cart, course]);
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const openLeadForm = (type: 'Student' | 'Corporate' = 'Student', course: string = '') => {
    setLeadType(type);
    setSelectedCourse(course);
    setIsLeadOpen(true);
    setIsCartOpen(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar 
          cartCount={cart.length} 
          onOpenCart={() => setIsCartOpen(true)} 
          onOpenLead={() => openLeadForm('Student')} 
        />

        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} cart={cart} onOpenLead={() => openLeadForm('Student')} />} />
          <Route path="/courses" element={<Courses onAddToCart={addToCart} cart={cart} />} />
          <Route path="/courses/:id" element={<CourseDetail onAddToCart={addToCart} cart={cart} onOpenLead={() => openLeadForm('Student')} />} />
          <Route path="/corporate" element={<Corporate onOpenLead={() => openLeadForm('Corporate')} />} />
        </Routes>

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart} 
          onRemove={removeFromCart} 
          onCheckout={() => openLeadForm('Student', cart.map(c => c.name).join(', '))} 
        />

        <LeadForm 
          isOpen={isLeadOpen} 
          onClose={() => setIsLeadOpen(false)} 
          type={leadType}
          initialCourse={selectedCourse}
        />
      </div>
    </Router>
  );
}

