import React, { useEffect, useState } from 'react';
import { Career } from '../interfaces/Career';
import CareerCard from '../components/CareerCard';
import '../styles/components/CareerPage.css';
import CareersData from '../data/careers.json';

const CareerPage: React.FC = () => {
    const [careers, setCareers] = useState<Career[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' }); // Or 'smooth' if preferred
    }, []);

    useEffect(() => {
        setCareers(CareersData);
    }, []);

    const filteredCareers = careers.filter((career) =>
        career.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="career-header">
                <video
                    className="career-background-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src="/videos/career.mp4" type="video/mp4" />
                   
                </video>

                {/* Overlay Content */}
                <div className="career-header-overlay">
                    <h1 className="career-title">Career Paths in South Africa</h1>
                    <p>Discover trending careers, skills in demand, and where to start.</p>
                    <input
                        type="text"
                        placeholder="Search for a career..."
                        className="career-search-bar"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="career-page-container">
                <div className="career-cards-container">
                    {filteredCareers.map((career) => (
                        <CareerCard key={career.id} career={career} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CareerPage;
