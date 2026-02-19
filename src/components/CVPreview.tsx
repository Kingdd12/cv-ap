import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const fadeIn = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut" }
};

const sectionVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 }
};

interface CVPreviewProps {
  data: CVData;
}

export default function CVPreview({ data }: CVPreviewProps) {
  const { personalInfo, experience, education, skills, template = 'modern' } = data;

  if (template === 'classic') {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white p-8 md:p-12 shadow-md border border-slate-200 min-h-[1056px] max-w-[816px] mx-auto print:shadow-none print:border-none print:p-0 print:m-0 w-full font-serif"
      >
        {/* Classic Header */}
        <motion.header 
          layout
          className="text-center mb-10 border-b-4 border-double border-slate-900 pb-6 flex flex-col items-center"
        >
          <AnimatePresence mode="popLayout">
            {personalInfo.photoUrl && (
              <motion.div 
                key="photo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mb-6"
              >
                <img 
                  src={personalInfo.photoUrl} 
                  alt={personalInfo.fullName} 
                  className="w-32 h-32 rounded-full border-2 border-slate-900 object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
          <motion.h1 
            key={personalInfo.fullName}
            {...fadeIn}
            className="text-4xl font-bold text-slate-900 tracking-tight mb-3"
          >
            {personalInfo.fullName || 'Your Name'}
          </motion.h1>
          <motion.div layout className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-800">
            <AnimatePresence mode="popLayout">
              {personalInfo.email && <motion.span key="email" {...fadeIn}>{personalInfo.email}</motion.span>}
              {personalInfo.phone && <motion.span key="phone" {...fadeIn}>{personalInfo.phone}</motion.span>}
              {personalInfo.address && <motion.span key="address" {...fadeIn}>{personalInfo.address}</motion.span>}
              {personalInfo.website && (
                <motion.a 
                  key="website"
                  {...fadeIn}
                  href={personalInfo.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:underline"
                >
                  {personalInfo.website.replace(/^https?:\/\//, '')}
                </motion.a>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.header>

        {/* Classic Summary */}
        <AnimatePresence mode="popLayout">
          {personalInfo.summary && (
            <motion.section 
              key="summary"
              layout
              {...fadeIn}
              className="mb-8"
            >
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-3 text-center border-b border-slate-900 pb-1">
                Professional Summary
              </h2>
              <motion.p 
                key={personalInfo.summary}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-800 leading-relaxed whitespace-pre-wrap text-justify"
              >
                {personalInfo.summary}
              </motion.p>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Classic Experience */}
        <AnimatePresence mode="popLayout">
          {experience.length > 0 && (
            <motion.section 
              key="experience"
              layout
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              className="mb-8"
            >
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 text-center border-b border-slate-900 pb-1">
                Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <motion.div layout key={exp.id} variants={itemVariants}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-md font-bold text-slate-900">{exp.position || 'Position'}</h3>
                      <span className="text-sm font-bold text-slate-800 italic">
                        {exp.startDate} {exp.startDate && exp.endDate ? '–' : ''} {exp.endDate}
                      </span>
                    </div>
                    <div className="text-md font-bold text-slate-800 mb-2 italic">
                      {exp.company || 'Company Name'}
                    </div>
                    {exp.description && (
                      <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">
                        {exp.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Classic Education */}
        <AnimatePresence mode="popLayout">
          {education.length > 0 && (
            <motion.section 
              key="education"
              layout
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              className="mb-8"
            >
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 text-center border-b border-slate-900 pb-1">
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <motion.div layout key={edu.id} variants={itemVariants}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-md font-bold text-slate-900">{edu.degree || 'Degree'}</h3>
                      <span className="text-sm font-bold text-slate-800 italic">
                        {edu.startDate} {edu.startDate && edu.endDate ? '–' : ''} {edu.endDate}
                      </span>
                    </div>
                    <div className="text-md text-slate-800 italic">
                      {edu.school || 'School Name'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Classic Skills */}
        <AnimatePresence mode="popLayout">
          {skills.length > 0 && skills.some(s => s.trim() !== '') && (
            <motion.section 
              key="skills"
              layout
              {...fadeIn}
            >
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-3 text-center border-b border-slate-900 pb-1">
                Skills
              </h2>
              <motion.div 
                layout
                className="text-center text-slate-800 text-sm leading-relaxed"
              >
                {skills.filter(s => s.trim() !== '').join(' • ')}
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  if (template === 'minimal') {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white p-8 md:p-12 shadow-md border border-slate-200 min-h-[1056px] max-w-[816px] mx-auto print:shadow-none print:border-none print:p-0 print:m-0 w-full font-sans"
      >
        {/* Minimal Header */}
        <motion.header layout className="mb-12 flex justify-between items-start">
          <div>
            <motion.h1 
              key={personalInfo.fullName}
              {...fadeIn}
              className="text-5xl font-light text-slate-900 tracking-tighter mb-4"
            >
              {personalInfo.fullName || 'Your Name'}
            </motion.h1>
            <motion.div layout className="flex flex-col gap-1 text-xs text-slate-500 uppercase tracking-widest font-medium">
              <AnimatePresence mode="popLayout">
                {personalInfo.email && <motion.span key="email" {...fadeIn}>{personalInfo.email}</motion.span>}
                {personalInfo.phone && <motion.span key="phone" {...fadeIn}>{personalInfo.phone}</motion.span>}
                {personalInfo.address && <motion.span key="address" {...fadeIn}>{personalInfo.address}</motion.span>}
                {personalInfo.website && (
                  <motion.a 
                    key="website"
                    {...fadeIn}
                    href={personalInfo.website} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-slate-900"
                  >
                    {personalInfo.website.replace(/^https?:\/\//, '')}
                  </motion.a>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
          <AnimatePresence mode="popLayout">
            {personalInfo.photoUrl && (
              <motion.div 
                key="photo"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-24 h-24 grayscale hover:grayscale-0 transition-all duration-500"
              >
                <img 
                  src={personalInfo.photoUrl} 
                  alt={personalInfo.fullName} 
                  className="w-full h-full object-cover rounded-lg"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* Minimal Summary */}
        <AnimatePresence mode="popLayout">
          {personalInfo.summary && (
            <motion.section 
              key="summary"
              layout
              {...fadeIn}
              className="mb-12"
            >
              <motion.p 
                key={personalInfo.summary}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-600 leading-relaxed whitespace-pre-wrap text-lg font-light italic"
              >
                {personalInfo.summary}
              </motion.p>
            </motion.section>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 gap-12">
          {/* Minimal Experience */}
          <AnimatePresence mode="popLayout">
            {experience.length > 0 && (
              <motion.section 
                key="experience"
                layout
                variants={sectionVariants}
                initial="initial"
                animate="animate"
              >
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">
                  Experience
                </h2>
                <div className="space-y-10">
                  {experience.map((exp) => (
                    <motion.div layout key={exp.id} variants={itemVariants}>
                      <div className="mb-2">
                        <h3 className="text-lg font-medium text-slate-900">{exp.position || 'Position'}</h3>
                        <div className="text-sm text-slate-500">
                          {exp.company || 'Company Name'} / {exp.startDate} {exp.startDate && exp.endDate ? '–' : ''} {exp.endDate}
                        </div>
                      </div>
                      {exp.description && (
                        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                          {exp.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Minimal Education */}
          <AnimatePresence mode="popLayout">
            {education.length > 0 && (
              <motion.section 
                key="education"
                layout
                variants={sectionVariants}
                initial="initial"
                animate="animate"
              >
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">
                  Education
                </h2>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <motion.div layout key={edu.id} variants={itemVariants}>
                      <h3 className="text-md font-medium text-slate-900">{edu.degree || 'Degree'}</h3>
                      <div className="text-sm text-slate-500">
                        {edu.school || 'School Name'} / {edu.startDate} {edu.startDate && edu.endDate ? '–' : ''} {edu.endDate}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Minimal Skills */}
          <AnimatePresence mode="popLayout">
            {skills.length > 0 && skills.some(s => s.trim() !== '') && (
              <motion.section 
                key="skills"
                layout
                {...fadeIn}
              >
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {skills.filter(s => s.trim() !== '').map((skill, index) => (
                    <motion.span
                      layout
                      key={index}
                      className="text-slate-600 text-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }

  // Default: Modern Template
  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white p-8 md:p-12 shadow-md border border-slate-200 min-h-[1056px] max-w-[816px] mx-auto print:shadow-none print:border-none print:p-0 print:m-0 w-full"
    >
      {/* Header */}
      <motion.header layout className="border-b-2 border-slate-800 pb-6 mb-6 flex justify-between items-end">
        <div>
          <motion.h1 
            key={personalInfo.fullName}
            {...fadeIn}
            className="text-4xl font-bold text-slate-900 tracking-tight mb-2 uppercase"
          >
            {personalInfo.fullName || 'Your Name'}
          </motion.h1>
          <motion.div layout className="flex flex-wrap gap-4 text-sm text-slate-600">
            <AnimatePresence mode="popLayout">
              {personalInfo.email && (
                <motion.div key="email" {...fadeIn} className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  <span>{personalInfo.email}</span>
                </motion.div>
              )}
              {personalInfo.phone && (
                <motion.div key="phone" {...fadeIn} className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  <span>{personalInfo.phone}</span>
                </motion.div>
              )}
              {personalInfo.address && (
                <motion.div key="address" {...fadeIn} className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{personalInfo.address}</span>
                </motion.div>
              )}
              {personalInfo.website && (
                <motion.div key="website" {...fadeIn} className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {personalInfo.website.replace(/^https?:\/\//, '')}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
        <AnimatePresence mode="popLayout">
          {personalInfo.photoUrl && (
            <motion.div 
              key="photo"
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
              className="w-28 h-28 shrink-0"
            >
              <img 
                src={personalInfo.photoUrl} 
                alt={personalInfo.fullName} 
                className="w-full h-full object-cover rounded-xl border-2 border-slate-800"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Summary */}
      <AnimatePresence mode="popLayout">
        {personalInfo.summary && (
          <motion.section 
            key="summary"
            layout
            {...fadeIn}
            className="mb-8"
          >
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-300 pb-1">
              Professional Summary
            </h2>
            <motion.p 
              key={personalInfo.summary}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-700 leading-relaxed whitespace-pre-wrap"
            >
              {personalInfo.summary}
            </motion.p>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Experience */}
      <AnimatePresence mode="popLayout">
        {experience.length > 0 && (
          <motion.section 
            key="experience"
            layout
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            className="mb-8"
          >
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-300 pb-1">
              Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <motion.div layout key={exp.id} variants={itemVariants}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-md font-bold text-slate-800">{exp.position || 'Position'}</h3>
                    <span className="text-sm font-medium text-slate-600 whitespace-nowrap ml-4">
                      {exp.startDate} {exp.startDate && exp.endDate ? '–' : ''} {exp.endDate}
                    </span>
                  </div>
                  <div className="text-md font-medium text-indigo-700 mb-2">
                    {exp.company || 'Company Name'}
                  </div>
                  {exp.description && (
                    <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Education */}
      <AnimatePresence mode="popLayout">
        {education.length > 0 && (
          <motion.section 
            key="education"
            layout
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            className="mb-8"
          >
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-300 pb-1">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <motion.div layout key={edu.id} variants={itemVariants}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-md font-bold text-slate-800">{edu.degree || 'Degree'}</h3>
                    <span className="text-sm font-medium text-slate-600 whitespace-nowrap ml-4">
                      {edu.startDate} {edu.startDate && edu.endDate ? '–' : ''} {edu.endDate}
                    </span>
                  </div>
                  <div className="text-md text-slate-700">
                    {edu.school || 'School Name'}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Skills */}
      <AnimatePresence mode="popLayout">
        {skills.length > 0 && skills.some(s => s.trim() !== '') && (
          <motion.section 
            key="skills"
            layout
            {...fadeIn}
          >
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-300 pb-1">
              Skills
            </h2>
            <motion.div layout className="flex flex-wrap gap-2 mt-3">
              {skills.filter(s => s.trim() !== '').map((skill, index) => (
                <motion.span
                  layout
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="px-3 py-1 bg-slate-100 text-slate-800 text-sm font-medium rounded-md border border-slate-200"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
