import React from 'react';
import logo from './logo.svg';
import './App.css';
import  { Data } from './Accordion';
import Basic from './Basic';
import Intermediate from './Intermediate';
import Advance from './Advance';


function App() {

  const itemsdata : Data[] = [
          {
            title: "What is Github and how does it work?",
            content:
              "GitHub is the home for all developers—a platform where you can share code, contribute to open source projects, or even automate your workflow with tools like GitHub Actions and Packages. If you’re just getting started with GitHub, you may know us best as a place for version control and collaboration.",
          },
          {
            title: "How do I see GitHub's availability?",
            content: "Check our real-time status report",
          },
          {
            title: "Why is GitHub so popular?",
            content:
              "GitHub is built by developers for developers, and we’re proud to be home to the world’s largest open source community. With 50 million developers and millions more open source projects, GitHub has become the go-to place to collaborate and build software together.",
          },
]
  return (
    <div className="App">
hi there

<div className="form-group">
  <label htmlFor="paperInputs1">Input</label>
  <input type="text" placeholder="Nice input" id="paperInputs1"/>

{/* <Accordion  items = {itemsdata} /> */}


<div style={{height:"200px"}}></div>
<Basic items = {itemsdata}  />
<div style={{height:"200px"}}></div>
<Intermediate items = {itemsdata}  />
<div style={{height:"200px"}}></div>
<Advance items = {itemsdata}  />
</div>
</div>
  );
}

export default App;
