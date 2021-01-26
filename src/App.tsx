import React from 'react';
import ReactDOM from 'react-dom';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';


import logo from './assets/logo.svg';
import './styles/app.scss';
import Main from './components/main';

function App() {
  //Remove and remove anything unneccesary
  const reactApp = 
    <div className="App">
    <header className="App-header">
      <img src={logo} className="App-logo" alt="logo" />
      <p>
        Edit <code>src/App.tsx</code> and save to reload.
      </p>
      <a
        className="App-link"
        href="https://reactjs.org"
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn React
      </a>
    </header>
  </div>

  return (
    <> 
      <Main />
      {reactApp}
      {reactApp}
      <AwesomeSlider>
        <div>1</div>
        <div>2</div>
        <div>3</div>
        <div>4</div>
      </AwesomeSlider>
      {reactApp}
    </>
  );
}

export default App;
