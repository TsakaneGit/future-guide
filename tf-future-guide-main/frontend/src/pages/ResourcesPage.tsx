import { Resources } from '../interfaces/Resources';
import ResourcesCard from '../components/ResourcesCard';
import resourcesData from '../data/resources.json';
import { useState, useEffect } from 'react';
import '../styles/components/ResourcesPage.css';




function ResourcesPage() {
  const [resources, setResources] = useState<Resources[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setResources(resourcesData);
  }, []);

  const filteredResources = resources.filter((res) => {
    const term = searchTerm.toLowerCase();
    return (
      res.title.toLowerCase().includes(term) ||
      res.description.toLowerCase().includes(term) ||
      res.categories.join(', ').toLowerCase().includes(term)
    );
  });

  return (
    <>
   
      <div className='hero-header'>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className='hero-video'
        >
          <source src="/videos/resources.mp4" type="video/mp4" />
  
        </video>
        
        <div className='hero-content'>
          <h1>Discover Amazing Resources</h1>
          <p className='hero-subtitle'>Jumpstart your tech career with bootcamps, paid and free learning resources</p>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title, category, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div> 

      <div className='container'>
        <div className="page">
          <div className="card-grid">
            {filteredResources.length > 0 ? (
              filteredResources.map((res) => (
                <ResourcesCard key={res.id} resources={res} />
              ))
            ) : (
              <p className="no-results">No resources found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ResourcesPage;