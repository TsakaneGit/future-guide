import React, { useState, useEffect, useRef } from 'react';
import UniversityList from '../components/universities/UniversityList';
import { Search, MapPin, SortAsc, BookOpen, Loader } from 'lucide-react';
import universitiesData from '../data/universities.json';
import '../styles/components/university-styles.css';

interface UniversityProps {
  id: number;
  name: string;
  location: string;
  ranking: string;
  stem_programs: string[];
  stem_research: string[];
  website: string;
  admission: {
    aps: number;
    fees: string;
  };
}

const Universities: React.FC = () => {
  const [universities, setUniversities] = useState<UniversityProps[]>([]);
  const [filters, setFilters] = useState({
    location: '',
    search: '',
    sortBy: 'name'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showHero, setShowHero] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setUniversities(universitiesData as UniversityProps[]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowHero(window.scrollY <= 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, location: e.target.value }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  };

  const locations = [...new Set(universities.map(uni => uni.location))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - With Larger Background Video */}
      <div className={`university-hero ${showHero ? 'h-screen' : 'h-[50vh]'} relative overflow-hidden transition-all duration-300`}>
        {/* Background Video - Full screen container */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="absolute w-full h-full object-cover"
          >
            <source src="/videos/universities.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/85 to-blue-600/85"></div>
        </div>
        
        {/* Content - Centered over the video */}
        <div className="relative z-10 h-full flex flex-col justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className={`${showHero ? 'text-6xl' : 'text-4xl'} font-bold text-white mb-6 transition-all duration-300`}>
              Explore South African Universities
            </h1>
            <p className={`${showHero ? 'opacity-100' : 'opacity-0 h-0'} text-xl md:text-2xl text-white max-w-3xl mx-auto transition-all duration-300 bg-blue-800/50 backdrop-blur-sm px-6 py-3 rounded-lg inline-block border border-white/10 shadow-md`}>
              Discover top STEM programs at the leading educational institutions across South Africa.
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Filters Section */}
      <div className="filters-container">
        <div className="container mx-auto px-4">
          <div className="filters-content flex flex-col gap-y-4">
            <div className="filter-group">
              <div className="relative">
                <Search className="filter-icon" size={20} />
                <input
                  type="text"
                  placeholder="Search universities, programs, or research areas..."
                  value={filters.search}
                  onChange={handleSearchChange}
                  className="w-full"
                />
              </div>
            </div>

            <div className="filter-group">
              <div className="relative">
                <MapPin className="filter-icon" size={20} />
                <select
                  value={filters.location}
                  onChange={handleLocationChange}
                  className="w-full"
                >
                  <option value="">All Locations</option>
                  {locations.map((location, index) => (
                    <option key={index} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-group">
              <div className="relative">
                <SortAsc className="filter-icon" size={20} />
                <select
                  value={filters.sortBy}
                  onChange={handleSortChange}
                  className="w-full"
                >
                  <option value="name">Sort by Name</option>
                  <option value="aps">Sort by APS (High to Low)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div className="flex items-center text-gray-700">
            <BookOpen size={20} className="mr-2" />
            <span className="font-medium">
              {isLoading ? 'Loading...' : `Showing ${universities.length} institutions`}
            </span>
          </div>
        </div>
        
        {isLoading ? (
          <div className="loading-container">
            <Loader className="loading-spinner" size={40} />
            <p className="loading-text">Loading universities data...</p>
          </div>
        ) : (
          <UniversityList universities={universities} filters={filters} />
        )}
      </div>

      {/* Statistics Banner */}
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Top Universities</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">STEM Programs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">20+</div>
            <div className="stat-label">Research Centers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Universities;