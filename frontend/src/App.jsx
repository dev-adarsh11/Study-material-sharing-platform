import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import MaterialCard from './components/MaterialCard';
import MaterialForm from './components/MaterialForm';
import Toast from './components/Toast';
import LoadingSpinner from './components/LoadingSpinner';
import { Plus, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/materials';

export default function App() {
  const [materials, setMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Toast helpers
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Fetch all materials (with optional subject search)
  const fetchMaterials = async (subject = '') => {
    setIsLoading(true);
    try {
      const url = subject ? `${API_BASE_URL}?subject=${encodeURIComponent(subject)}` : API_BASE_URL;
      const res = await fetch(url);
      const json = await res.json();

      if (json.success) {
        setMaterials(json.data);
      } else {
        addToast(json.error || 'Failed to fetch materials.', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Cannot connect to the backend server.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchMaterials();
  }, []);

  // Search handler
  const handleSearch = (customQuery) => {
    const queryToUse = customQuery !== undefined ? customQuery : searchQuery;
    setActiveSearch(queryToUse);
    fetchMaterials(queryToUse);
    if (queryToUse) {
      addToast(`Showing results for "${queryToUse}"`, 'info');
    }
  };

  // Create material handler
  const handleCreateMaterial = async (formData) => {
    setIsUploading(true);
    try {
      const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const json = await res.json();

      if (json.success) {
        addToast('Study material uploaded successfully!', 'success');
        setIsFormOpen(false);
        // Refresh materials list
        fetchMaterials(activeSearch);
      } else {
        addToast(json.error || 'Failed to upload material.', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed during upload.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Delete material handler
  const handleDeleteMaterial = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      const json = await res.json();

      if (json.success) {
        addToast('Material deleted successfully.', 'success');
        // Filter out from state directly to feel instant, or refetch
        setMaterials((prev) => prev.filter((item) => item._id !== id));
      } else {
        addToast(json.error || 'Failed to delete material.', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed during deletion.', 'error');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
        {/* Hero Banner Section */}
        <section className="text-center space-y-6 max-w-3xl mx-auto py-4">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full text-indigo-400 text-xs sm:text-sm font-semibold animate-float">
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
            <span>Empower your learning journey</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Share and Discover <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent glow-text">
              Study Materials
            </span>
          </h1>
          
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Access, upload, and search engineering and academic notes, papers, and lecture materials shared by peers. Organize your academic repository effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setIsFormOpen(true)}
              className="glow-btn w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-8 py-3.5 rounded-2xl shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all active:scale-95"
            >
              <Plus className="w-5 h-5 shrink-0" />
              <span>Share a Resource</span>
            </button>
            
            <button
              onClick={() => fetchMaterials(activeSearch)}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white px-8 py-3.5 rounded-2xl transition-all active:scale-95"
              title="Refresh notes list"
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>Sync Library</span>
            </button>
          </div>
        </section>

        {/* Search Bar Section */}
        <section className="space-y-4">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={handleSearch}
          />
          {activeSearch && (
            <p className="text-center text-sm text-slate-400">
              Showing results for subject: <strong className="text-indigo-400 font-semibold">"{activeSearch}"</strong>
            </p>
          )}
        </section>

        {/* Materials Grid / Content Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-850 pb-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <span>Recent Submissions</span>
            </h2>
            <span className="text-xs text-slate-400 font-semibold px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              {materials.length} Resource{materials.length !== 1 ? 's' : ''} found
            </span>
          </div>

          {isLoading ? (
            <div className="py-20 flex justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : materials.length === 0 ? (
            <div className="glass-panel py-16 px-6 text-center rounded-3xl border border-slate-800 max-w-xl mx-auto space-y-5 animate-scale-up">
              <div className="w-16 h-16 bg-slate-800/40 rounded-2xl border border-slate-700/50 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-200">No resources found</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                  {activeSearch
                    ? `No study materials match the subject "${activeSearch}". Try searching for another subject or clear the search.`
                    : 'The shared library is currently empty. Be the first to upload reference material!'}
                </p>
              </div>
              <button
                onClick={() => {
                  if (activeSearch) {
                    setSearchQuery('');
                    setActiveSearch('');
                    fetchMaterials('');
                  } else {
                    setIsFormOpen(true);
                  }
                }}
                className="px-6 py-2.5 bg-slate-850 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/60 rounded-xl transition-all text-sm font-semibold active:scale-95"
              >
                {activeSearch ? 'Clear Search Filter' : 'Upload First Note'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {materials.map((material) => (
                <div key={material._id} className="h-full">
                  <MaterialCard
                    material={material}
                    onDelete={handleDeleteMaterial}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-slate-500 text-xs sm:text-sm font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p>© {new Date().getFullYear()} StudyVault Platform. Crafted for students, by students.</p>
          <p className="text-slate-650">Built with React, Express, MongoDB and Tailwind CSS.</p>
        </div>
      </footer>

      {/* Form Upload Modal */}
      <MaterialForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateMaterial}
        isLoading={isUploading}
      />

      {/* Floating Action Button for Mobile */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-6 right-6 md:hidden z-40 flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-full shadow-2xl transition-all duration-300 active:scale-90 hover:scale-105"
        title="Share study material"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Toast notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
