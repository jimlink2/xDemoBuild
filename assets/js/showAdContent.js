import React, { Component } from "react";
import ReactDOM from 'react-dom';

class ShowAdContent extends Component {
    userInteracted = false;

    markInteraction = () => {
        this.userInteracted = true;
        window.removeEventListener("pointerdown", this.markInteraction);
        window.removeEventListener("keydown", this.markInteraction);
    };

    componentWillUnmount() {
        window.removeEventListener("pointerdown", this.markInteraction);
        window.removeEventListener("keydown", this.markInteraction);
    }

    jQuerycode = () => {
      console.log("At top of jQuerycode() in showAdContent");

      let muted = false;
      
      let store = this.props.store;
      let incr = this.props.incr;
      console.log("store =", store);
      console.log("incr =", incr);

//      let searchStr = window.location.search;
//      
//      console.log("searchStr is " + searchStr);
//
//      if (searchStr.length > 0) {
//        var storePos = searchStr.indexOf("store");
//        var incrPos = searchStr.indexOf("incr");
//        if (storePos >= 0) {
//          var store = searchStr.substring(storePos + 6, storePos + 7);
//        }
//        if (incrPos >= 0) {
//          var incr = searchStr.substring(incrPos + 5, incrPos + 6);
//        }
//      } else {
//        var incr = '0';
//        var store = '1';
//      }
//      
//      console.log ("store is " + store);
//      console.log ("incr is " + incr);
      
      if (typeof incr == "undefined" || incr == '' || incr == null || isNaN(incr)) {
        incr = 0;
      } else {
        incr++;
        if (incr > 5) {
          incr = 0;
        }
      }
      
      let videoDone = false;
      let clickedAlready = false;
      //const tenDigit = searchStr.substring(10, 20);
      var nextSubstituteVideo = incr;
      var replaying = true;  // fake it into playing next video
      console.log("nextSubstituteVideo at top is " + nextSubstituteVideo);
      
      let thisVideo = document.getElementById('FourSnacksVideo2');
      console.log("this.userInteracted is " + this.userInteracted);
      if (!this.userInteracted) {
        thisVideo.muted = true;
      }
      console.log('thisVideo.muted is ' + thisVideo.muted);
      if (replaying) {
         console.log("replaying is true");
         switch(nextSubstituteVideo) {
           case 0:
             thisVideo.src = "./assets/ads/Pepsi Coke boy no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo++;
             //thisVideo.play();
             break;
           case 1:
             thisVideo.src = "./assets/ads/Coors no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo++;
             //thisVideo.play();
             break;
           case 2:
             thisVideo.src = "./assets/ads/Budweiser no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo++;
             //thisVideo.play();
             break;
           case 3:
             thisVideo.src = "./assets/ads/Snickers no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo++;
             //thisVideo.play();
             break;
           case 4:
             thisVideo.src = "./assets/ads/Hershey no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo++;
             //thisVideo.play();
             break;
           case 5:
             thisVideo.src = "./assets/ads/Coke hilltop with no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo = 0;
             //thisVideo.play();
             break;
           default:
             thisVideo.src = "./assets/ads/Coke hilltop with no text.mp4";
             thisVideo.load();
             videoDone = false;
             nextSubstituteVideo = 0;
             //thisVideo.play();
             break;
         }
      } else {
        console.log("replaying is false");
        thisVideo.src = "./assets/ads/Coke.mp4";
      }

      document.getElementById('forceNextScreen').onclick = function() {
        thisVideo.pause();
        //thisVideo.src = null;
        //document.getElementById('forceNextScreen').href = "screen5?tenDigit=" + tenDigit + "&faveNums=" + faveNums + "&pronoun=" + pronoun;
        //document.getElementById('forceNextScreen').href = "screen5?faveNums=" + faveNums + "&pronoun=" + pronoun;
        window.location.href = "Screen1.html?store=" + store + "&incr=" + incr;
      }
      document.getElementById('FourSnacksVideo2').addEventListener("click", function (event) {
        //document.getElementById('anchorStuff').click();
        event.preventDefault(); // Prevents the default action
      });
      
      thisVideo.onerror = function(e) {
          console.log("VIDEO ERROR", e);
      };

      thisVideo.onloadedmetadata = function() {
          console.log(
              "loaded metadata",
              thisVideo.videoWidth,
              thisVideo.videoHeight
          );
      };
      
      thisVideo.onended = function() {
         console.log("At top of onended function");
         window.location.href = "Screen1.html?store=" + store + "&incr=" + incr;
      }
      
      thisVideo.oncanplaythrough = function() {

          console.log("CAN PLAY");

          const v = document.getElementById('FourSnacksVideo2');

          console.log('offsetWidth =', v.offsetWidth);
          console.log('offsetHeight =', v.offsetHeight);

          const c = document.getElementById('video_container4');

          console.log('containerWidth =', c.offsetWidth);
          console.log('containerHeight =', c.offsetHeight);

          console.log(
              getComputedStyle(
                  document.getElementById('video_container4')
              ).width
          );
          
          console.log(
              getComputedStyle(
                  document.getElementById('FourSnacksVideo2')
              ).width
          );

          thisVideo.play();
      };
      //let videoStuff = window.sessionStorage.getItem("videoList");
      //var sessionstorage = require('sessionstorage');
      //let videoStuff = sessionstorage.getItem("videoList");
      //console.log('videoStuff B is ' + videoStuff);
//      var tree = require('directory-tree');
//      var dirInfo = tree(__dirname + './assets/ads/men/', '**/*.mp4');
//      var menVideos = dirInfo.children;
//      var videoStuff = JSON.stringify(menVideos);
//      console.log('videoStuff B is ' + videoStuff);
    }

    componentDidMount() {
      window.addEventListener("pointerdown", this.markInteraction);
      window.addEventListener("keydown", this.markInteraction);
      console.log("In showAdContent: Before jQuerycode()");
      this.jQuerycode();
    }
    
    render() {
        console.log("At top of render() in showAdContent...");
        return (
        <div id="screen4Div" className="row bg-white" 
             style={{ padding: '1em 0 0 0' }}>
            <a id="forceNextScreen" href="#"></a>
            <div className="col-10 offset-1">
                <div className="row">
                    <div className="col-12 font-weight-bolder my-5 standardText2 topOfHome">
                      <div className="topOfHome2 text-center">
                        <div className="centeredStuff">
  						          <div>
                            <div id="video_container4">
                              <a id="anchorStuff" href="#">
                                <div id="tapForFreePlay">
                                  &nbsp;
                                </div>
                              </a>
                              <video
                                  id="FourSnacksVideo2"
                                  muted
                                  autoPlay
                                  playsInline
                                  style={{
                                    width: '100vw',
                                    height: '95vh',
                                    objectFit: 'contain'
                                  }}
                                >
                                  <source id="Screen4Video" type="video/mp4" />
                              </video>
                            </div>
                        </div>
                        </div>
                      </div>
                    </div>
                </div>
            </div>
        </div>
       )
    }
}

export default ShowAdContent;