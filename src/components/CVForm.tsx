import React, { useState } from 'react';
import { CVData, Experience, Education } from '../types';
import { Plus, Trash2, Camera, Edit2 } from 'lucide-react';
import ImageEditor from './ImageEditor';
import { AnimatePresence } from 'motion/react';

interface CVFormProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

export default function CVForm({ data, onChange }: CVFormProps) {
  const [isEditingImage, setIsEditingImage] = useState(false);

  const updatePersonalInfo = (field: keyof CVData['personalInfo'], value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value },
    });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      startDate: '',
      endDate: '',
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  const updateSkills = (value: string) => {
    const skills = value.split(',').map((s) => s.trim());
    onChange({ ...data, skills });
  };

  return (
    <div className="space-y-8 p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      {/* Personal Info */}
      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-6">Personal Information</h2>
        
        {/* Profile Picture Upload */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-md group-hover:shadow-lg transition-all">
              {data.personalInfo.photoUrl ? (
                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <Camera className="w-10 h-10" />
                </div>
              )}
            </div>
            <button
              onClick={() => setIsEditingImage(true)}
              className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-110"
            >
              {data.personalInfo.photoUrl ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-3 font-medium uppercase tracking-wider">Profile Picture</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-600">Full Name</label>
            <input
              type="text"
              value={data.personalInfo.fullName}
              onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-600">Email</label>
            <input
              type="email"
              value={data.personalInfo.email}
              onChange={(e) => updatePersonalInfo('email', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-600">Phone</label>
            <input
              type="tel"
              value={data.personalInfo.phone}
              onChange={(e) => updatePersonalInfo('phone', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="+1 234 567 890"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-600">Address</label>
            <input
              type="text"
              value={data.personalInfo.address}
              onChange={(e) => updatePersonalInfo('address', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="City, Country"
            />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm font-medium text-slate-600">Website / Link</label>
            <input
              type="url"
              value={data.personalInfo.website}
              onChange={(e) => updatePersonalInfo('website', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="linkedin.com/in/johndoe"
            />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm font-medium text-slate-600">Professional Summary</label>
            <textarea
              value={data.personalInfo.summary}
              onChange={(e) => updatePersonalInfo('summary', e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
              placeholder="A brief summary of your professional background and goals..."
            />
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isEditingImage && (
          <ImageEditor
            initialImage={data.personalInfo.photoUrl}
            onSave={(url) => {
              updatePersonalInfo('photoUrl', url);
              setIsEditingImage(false);
            }}
            onCancel={() => setIsEditingImage(false)}
          />
        )}
      </AnimatePresence>

      {/* Experience */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-800">Experience</h2>
          <button
            onClick={addExperience}
            className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Experience
          </button>
        </div>
        <div className="space-y-6">
          {data.experience.map((exp) => (
            <div key={exp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group">
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="Company Name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="Job Title"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">Start Date</label>
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="MM/YYYY"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">End Date</label>
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="MM/YYYY or Present"
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm font-medium text-slate-600">Description</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none resize-none"
                    placeholder="Describe your responsibilities and achievements..."
                  />
                </div>
              </div>
            </div>
          ))}
          {data.experience.length === 0 && (
            <p className="text-sm text-slate-500 italic">No experience added yet.</p>
          )}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-800">Education</h2>
          <button
            onClick={addEducation}
            className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Education
          </button>
        </div>
        <div className="space-y-6">
          {data.education.map((edu) => (
            <div key={edu.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group">
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">School</label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="University or School Name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="Bachelor of Science in..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">Start Date</label>
                  <input
                    type="text"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="YYYY"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">End Date</label>
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white outline-none"
                    placeholder="YYYY or Expected YYYY"
                  />
                </div>
              </div>
            </div>
          ))}
          {data.education.length === 0 && (
            <p className="text-sm text-slate-500 italic">No education added yet.</p>
          )}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Skills</h2>
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-600">Comma-separated skills</label>
          <input
            type="text"
            value={data.skills.join(', ')}
            onChange={(e) => updateSkills(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="JavaScript, React, Node.js, Project Management..."
          />
        </div>
      </section>
    </div>
  );
}
