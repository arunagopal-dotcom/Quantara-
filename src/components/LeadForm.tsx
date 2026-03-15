import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialCourse?: string;
  type?: 'Student' | 'Corporate';
}

export default function LeadForm({ isOpen, onClose, type = 'Student' }: LeadFormProps) {
  // Using the full links provided by the user
  const formUrl = type === 'Student' 
    ? "https://docs.google.com/forms/d/e/1FAIpQLSeMr0BhIsdx02kf8f1pdk4mu9NdNM8d9dz70P9s-Knfmg5oig/viewform?embedded=true" 
    : "https://docs.google.com/forms/d/e/1FAIpQLSdQGacFsNJ4O4xmx4hbxN4P8P3c-DpmXOFUGEvq54XPxndA_A/viewform?embedded=true";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh]"
      >
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="text-xl font-bold text-slate-900">
            {type === 'Student' ? 'Request a Call' : 'Partner With Us'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 bg-slate-50 overflow-hidden relative">
          <iframe 
            src={formUrl}
            className="w-full h-full border-none"
            title="Lead Capture Form"
          >
            Loading…
          </iframe>
        </div>
      </motion.div>
    </div>
  );
}
