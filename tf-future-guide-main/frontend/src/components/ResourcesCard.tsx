

import React from 'react'
import type { Resources } from '../interfaces/Resources';
import '../styles/components/ResourcesCard.css'

interface ResourcesPros{

  resources:Resources;

}

const ResourcesPage: React.FC< ResourcesPros> = ({resources}) => {
  return (
    <div className='card'>
      <div className='infoContainer'>
      <h3>{resources.title}</h3>
      <p><strong>Cartegory:</strong> {resources.categories}</p>
      <p><strong>Cost:</strong> {resources.cost}</p>
      <p><strong>Language:</strong> {resources.language}</p>
      <p><strong>Level:</strong> {resources.level}</p>
      <p><strong>SA Relevent:</strong> {resources.sa_relevant}</p>
      <p><strong>Descriotion:</strong> {resources.description}</p>
      </div>
      <div className='btn-container'>
      <button><a href={resources.url} target="_blank" rel="noopener noreferrer">
        Explore
      </a></button>
      </div>
      
      
    </div>
    
  )
}

export default ResourcesPage
