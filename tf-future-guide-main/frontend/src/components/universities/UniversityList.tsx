import React from 'react';
import UniversityCard from './UniversityCard';
import { Loader } from 'lucide-react';

interface UniversityListProps {
  universities?: UniversityProps[];
  filters: {
    location: string;
    search: string;
    sortBy: string;
  };
}

export interface UniversityProps {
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

const UniversityList: React.FC<UniversityListProps> = ({ universities = [], filters }) => {
  // Filter universities
  const filteredUniversities = universities.filter(uni => {
    const matchesLocation = filters.location ? uni.location === filters.location : true;
    const matchesSearch = filters.search 
      ? uni.name.toLowerCase().includes(filters.search.toLowerCase()) || 
        uni.stem_programs.some((program: string) => program.toLowerCase().includes(filters.search.toLowerCase())) ||
        uni.stem_research.some((research: string) => research.toLowerCase().includes(filters.search.toLowerCase()))
      : true;
    return matchesLocation && matchesSearch;
  });

  // Sort universities
  const sortedUniversities = [...filteredUniversities].sort((a, b) => {
    if (filters.sortBy === 'aps') {
      return b.admission.aps - a.admission.aps;
    }
    return a.name.localeCompare(b.name);
  });

  if (universities.length === 0) {
    return (
      <div className="loading-container">
        <Loader className="loading-spinner" size={32} />
        <p className="loading-text">Loading universities...</p>
      </div>
    );
  }

  if (sortedUniversities.length === 0) {
    return (
      <div className="no-results">
        <h3 className="no-results-heading">No universities found</h3>
        <p className="no-results-text">Try adjusting your search filters</p>
      </div>
    );
  }

  return (
    <div className="university-grid">
      {sortedUniversities.map((university, index) => (
        <UniversityCard 
          key={university.id} 
          {...university} 
          animationDelay={index} 
        />
      ))}
    </div>
  );
};

export default UniversityList;