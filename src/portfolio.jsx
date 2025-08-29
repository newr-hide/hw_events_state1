import React, {Component} from "react";
import './App.css';
import {Toolbar, ProjectList} from './main.jsx'
// import ProjectList from './main.jsx'
class Portfolio extends Component{
    constructor(props) {
        super(props)
        this.state = {
       filters : ["All", "Websites", "Flayers", "Business Cards"],
       selected : 'All', 
       projects : 
        [{
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/mon.jpg",
            category: "Business Cards"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/codystretch.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_003.jpg",
            category: "Business Cards"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290.png",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
            category: "Business Cards"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_1.png",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_2.png",
            category: "Flayers"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/the_ninetys_brand.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/dia.jpg",
            category: "Business Cards"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
            category: "Business Cards"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197_1.jpg",
            category: "Websites"
          }, {
            img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_3.png",
            category: "Flayers"
          }],
          filterProjects: []
        }
          
       
    }

    componentDidMount() {
      this.onFilterProjects();
  }

    onFilterProjects = () => {
      this.setState((prevState) => {
        let filterProjects;
        if (prevState.selected === 'All') {
          filterProjects = prevState.projects;
        } else {
          filterProjects = prevState.projects.filter(project => project.category === prevState.selected);
        }
        return { filterProjects };
      });
    };

    onSelectFilter = (event) => {
      // console.log(event)
      
        this.setState({ selected: event}, () => {
          this.onFilterProjects();} 
        );
        // console.log(this.state.selected)
    };

    


    render() {
        const {filterProjects} = this.state;
        return(
            <div className="container">
               <Toolbar filters={this.state.filters} onSelectFilter={this.onSelectFilter} />
               <ProjectList projects={this.state.filterProjects} />
            </div>
        );
    }
}
export default Portfolio