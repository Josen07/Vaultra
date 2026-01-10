import React from 'react';
import { useNavigate } from 'react-router-dom';

// A small reusable Card component for your categories
const CategoryCard = ({ title, description, icon, color }) => (
  <div className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
    <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-2xl mb-4`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800">{title}</h3>
    <p className="text-slate-500 mt-2 text-sm leading-relaxed">{description}</p>
    <div className="mt-4 flex items-center text-sm font-semibold text-blue-600 group-hover:underline">
      Explore Projects →
    </div>
  </div>
);

function App() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 1. NAVIGATION BAR */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-blue-600">
            VAULTRA
          </div>
          <div className="hidden md:flex space-x-8 font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition">Browse</a>
            <a href="#" className="hover:text-blue-600 transition">How it Works</a>
            <a href="#" className="hover:text-blue-600 transition">About</a>
          </div>
          <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Start a Campaign
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Fund what <span className="text-blue-600">matters.</span> <br />
          Build what lasts.
        </h1>
        <p className="text-lg text-slate-600 mb-10">
          The all-in-one crowdsourcing platform for medical support, 
          innovative startups, and creative visions.
        </p>
      </header>

      {/* 3. CATEGORY GRID */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard 
            title="Medical Care" 
            description="Helping families cover surgeries, treatments, and recovery costs."
            icon="🏥"
            color="bg-red-50"
          />
          <CategoryCard 
            title="Tech Startups" 
            description="Launch the next big thing in AI, hardware, or software."
            icon="🚀"
            color="bg-blue-50"
          />
          <CategoryCard 
            title="Creative Arts" 
            description="Funding for independent films, music albums, and art projects."
            icon="🎨"
            color="bg-purple-50"
          />
          <CategoryCard 
            title="Social Impact" 
            description="Community projects, education, and environmental causes."
            icon="🌍"
            color="bg-green-50"
          />
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p>© 2025 Vaultra Crowdfunding. Empowering ideas worldwide.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;