import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css';
import Portfolio from './portfolio'

const ProjectList = ({projects}) => {
  return (
    <div className="project-list">
                {projects && projects.map((project, index) => {
                    
                    return (
                        
                        <img key={index} src={project.img} className="project" alt={project.category} ></img>
                         
                        
                    )
                })}
                </div>
  );
};

const Toolbar = ({ filters, onSelectFilter }) => {
  
  return (
 <div className="btn-list">
                {filters.map((filter, index) => {
                    return(
                    <button onClick={() => onSelectFilter(filter)} className="btn" key={index}>{filter}</button>)
                    // console.log(filter)
                })}</div>)}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
)

export  {ProjectList, Toolbar};