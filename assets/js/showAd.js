'use strict';
import Header from './header.js';
import MenuBar from './menuBar.js';
import ShowAdContent from './showAdContent.js';
import Footer from './footer.js';
import CGATxt from './CGATxt.js';
import EDGETxt from './EDGETxt.js';
import AdsTxt from './adsTxt.js';
import MethodTxt from './methodTxt.js';

import React from "react";
import ReactDOM from 'react-dom';

//var sessionstorage = require('sessionstorage');
//let videoStuff = sessionstorage.getItem("videoList");
//console.log('videoStuff A is ' + videoStuff);

function App() {
    const queryParameters = new URLSearchParams(window.location.search);
    console.log("In showAd.js, queryParameters is " + queryParameters);
    const store = queryParameters.get('store') || "1";
    const incr = queryParameters.get("incr") || "0";
    return (
        <div className="row">
          <div className="col-12" style={{ background: '#004283', height: '100%vh' }}>
             <ShowAdContent store={store} incr={incr} />
          </div>
        </div>
    );
}

const domContainer = document.querySelector('#container');
ReactDOM.render(<App />, domContainer);