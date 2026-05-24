import React, { useState } from 'react';
import { ExternalLink, Calendar, BookOpen, Trash2, HelpCircle } from 'lucide-react';

export default function MaterialCard({ material, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const getSubjectColor = (subject) => {
    const hash = subject.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colors = [
      'from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30',
      'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
      'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
      'from-indigo-500/20 to-purple-500/20 text-indigo-400 border-indigo-500/30',
      'from-rose-500/20 to-red-500/20 text-rose-400 border-rose-500/30'
    ];
    return colors[hash % colors.length];
  };

  const badgeColor = getSubjectColor(material.subject);

  return (
    <div className="glass-card flex flex-col justify-between p-6 rounded-2xl h-full relative group">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border bg-gradient-to-r ${badgeColor}`}>
            {material.subject}
          </span>
          <span className="text-xs text-slate-400 flex items-center space-x-1 font-medium bg-slate-900/60 border border-slate-800/80 px-2.5 py-1 rounded-lg">
            <Calendar className="w-3 h-3 text-indigo-400 shrink-0" />
            <span>Sem {material.semester}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors duration-300 mb-2">
          {material.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6 whitespace-pre-line line-clamp-3">
          {material.description}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/60">
        <a
          href={material.fileLink.startsWith('http') ? material.fileLink : `https://${material.fileLink}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-xl transition-all duration-300 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 group-hover:scale-[1.02] active:scale-95"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>View Resource</span>
        </a>

        {/* Deletion with confirm safety */}
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all duration-300"
            title="Delete Material"
          >
            <Trash2 className="w-4.5 h-4.5" />
          </button>
        ) : (
          <div className="flex items-center space-x-1 bg-slate-900 border border-rose-500/20 px-2 py-1 rounded-xl animate-slide-in">
            <button
              onClick={() => {
                onDelete(material._id);
                setConfirmDelete(false);
              }}
              className="text-xs font-bold text-rose-400 hover:bg-rose-500 hover:text-white px-2 py-1.5 rounded-lg transition-colors"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs font-medium text-slate-400 hover:text-slate-200 px-2 py-1.5 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
