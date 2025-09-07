import React, { useState } from 'react';
import { MapPin, Award, Book, Microscope, Globe, ArrowRight, Coins } from 'lucide-react';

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
  animationDelay?: number;
}

const UniversityCard: React.FC<UniversityProps> = ({
  name,
  location,
  ranking,
  stem_programs,
  stem_research,
  website,
  admission,
  animationDelay = 0,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="university-card" style={{ animationDelay: `${0.1 * (animationDelay % 10)}s` }}>
      <div className="card-header">
        <h2 className="university-name">{name}</h2>
        <div className="flex justify-between items-center mt-2">
          <div className="location-badge">
            <MapPin size={16} />
            <span>{location}</span>
          </div>
          <div className="ranking-badge">
            <Award size={16} />
            <span>{ranking}</span>
          </div>
        </div>
      </div>
      
      <div className="card-body">
        <div className="admission-details">
          <div className="detail-row">
            <Coins size={18} className="detail-icon" />
            <span className="detail-label">Fees:</span>
            <span className="detail-value">{admission.fees}</span>
          </div>
          <div className="detail-row">
            <Award size={18} className="detail-icon" />
            <span className="detail-label">APS:</span>
            <span className="detail-value">{admission.aps}</span>
          </div>
        </div>
        
        <div className={`card-expanded ${expanded ? 'active' : ''}`}>
          <div className="p-4">
            <div className="mb-4">
              <div className="programs-heading">
                <Book size={18} className="programs-icon" />
                <span>STEM Programs</span>
              </div>
              <ul className="programs-list">
                {stem_programs.map((program, index) => (
                  <li key={index}>{program}</li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <div className="research-heading">
                <Microscope size={18} className="research-icon" />
                <span>Research Centers</span>
              </div>
              <ul className="research-list">
                {stem_research.map((research, index) => (
                  <li key={index}>{research}</li>
                ))}
              </ul>
            </div>

            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="website-link"
            >
              <Globe size={16} />
              <span>Visit Website</span>
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="toggle-button"
      >
        {expanded ? 'Show Less' : 'Learn More'}
        <ArrowRight 
          size={16} 
          className={`toggle-arrow ${expanded ? 'active' : ''}`} 
        />
      </button>
    </div>
  );
};

export default UniversityCard;