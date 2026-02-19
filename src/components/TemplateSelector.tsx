import React from 'react';
import { TemplateType } from '../types';
import { Check, Layout } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TemplateSelectorProps {
  selected: TemplateType;
  onSelect: (template: TemplateType) => void;
}

const templates: { id: TemplateType; name: string; description: string; preview: string }[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean, professional with a touch of color.',
    preview: 'bg-slate-50 border-t-4 border-indigo-600',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional serif layout for formal roles.',
    preview: 'bg-white border-t-4 border-slate-900 font-serif',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Lightweight and typography-focused.',
    preview: 'bg-white border-t-2 border-slate-200',
  },
];

export default function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Layout className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-slate-800">Select Template</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {templates.map((template) => (
          <motion.button
            key={template.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(template.id)}
            className={cn(
              "relative flex flex-col text-left rounded-xl border-2 transition-all overflow-hidden group",
              selected === template.id
                ? "border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            )}
          >
            {/* Visual Preview Placeholder */}
            <div className={cn("h-24 w-full p-4 flex flex-col gap-1.5", template.preview)}>
              <div className="h-2 w-1/2 bg-slate-200 rounded" />
              <div className="h-1.5 w-full bg-slate-100 rounded" />
              <div className="h-1.5 w-3/4 bg-slate-100 rounded" />
              <div className="mt-auto flex gap-1">
                <div className="w-4 h-4 rounded-full bg-slate-200" />
                <div className="flex-1 h-1.5 bg-slate-100 rounded mt-1" />
              </div>
            </div>

            <div className="p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900 text-sm">{template.name}</span>
                {selected === template.id && (
                  <div className="bg-indigo-600 rounded-full p-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <p className="text-slate-500 text-xs leading-tight">{template.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
