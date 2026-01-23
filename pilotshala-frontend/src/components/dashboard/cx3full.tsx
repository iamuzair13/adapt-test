/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-css-tags */
"use client";

import { useEffect, useState } from "react";

interface CX3CalculatorProps {
  onClose?: () => void;
}

export default function CX3Calculator(_props: CX3CalculatorProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set DEBUG flags
    (window as any).DEBUG = true;
    (window as any).DEBUG_EVENTS = false;

    // Load scripts in order
    const loadScript = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(script);
      });

    async function init() {
      try {
        // Load all scripts in the correct order (matching original HTML)
        await loadScript("/cx3e/js/backend/calculator.js");
        await loadScript("/cx3e/js/backend/formatHmsDms.js");
        await loadScript("/cx3e/js/backend/units.js");
        await loadScript("/cx3e/js/backend/StopWatch.js");
        await loadScript("/cx3e/js/model/definedUnits.js");
        await loadScript("/cx3e/js/model/defaultUnits.js");
        await loadScript("/cx3e/js/backend/observable.js");
        await loadScript("/cx3e/js/backend/variables.js");
        await loadScript("/cx3e/js/backend/equations.js");
        await loadScript("/cx3e/js/model/CX3Settings.js");
        await loadScript("/cx3e/js/model/definedVariables.js");
        await loadScript("/cx3e/js/model/LinearEquations.js");
        await loadScript("/cx3e/js/model/GroundSpeedEquations.js");
        await loadScript("/cx3e/js/model/AltitudeEquations.js");
        await loadScript("/cx3e/js/model/AirSpeedEquations.js");
        await loadScript("/cx3e/js/model/CloudBaseEquations.js");
        await loadScript("/cx3e/js/model/StdAtmosphereEquations.js");
        await loadScript("/cx3e/js/model/FuelEquations.js");
        await loadScript("/cx3e/js/model/GlideEquations.js");
        await loadScript("/cx3e/js/model/WindCorrectionEquations.js");
        await loadScript("/cx3e/js/model/CompassHeadingEquations.js");
        await loadScript("/cx3e/js/model/TripPlannerEquations.js");
        await loadScript("/cx3e/js/model/RhumbLineEquations.js");
        await loadScript("/cx3e/js/model/WeightAndBalanceEquations.js");
        await loadScript("/cx3e/js/model/CX3Equations.js");
        await loadScript("/cx3e/js/model/CX3EquationsByUnits.js");
        await loadScript("/cx3e/js/model/timezones.js");
        await loadScript("/cx3e/js/model/CX3UserData.js");
        await loadScript("/cx3e/js/controller/CX3Calculator.js");
        await loadScript("/cx3e/js/view/misc.js");
        await loadScript("/cx3e/js/controller/EventHandler.js");
        await loadScript("/cx3e/js/view/BoundUI.js");
        await loadScript("/cx3e/js/view/Panel.js");
        await loadScript("/cx3e/js/controller/System.js");
        await loadScript("/cx3e/js/controller/FileOps.js");
        await loadScript("/cx3e/js/controller/widgetIDs.js");
        await loadScript("/cx3e/js/controller/Widget.js");
        await loadScript("/cx3e/js/controller/CX3MenuItemWidget.js");
        await loadScript("/cx3e/js/controller/CalculatorFieldWidget.js");
        await loadScript("/cx3e/js/controller/CX3TripItemWidget.js");
        await loadScript("/cx3e/js/controller/CX3CalculatorWidget.js");
        await loadScript("/cx3e/js/controller/TimerDisplayWidget.js");
        await loadScript("/cx3e/js/controller/ListScreen.js");
        await loadScript("/cx3e/js/controller/TimerScreen.js");
        await loadScript("/cx3e/js/controller/keypad.js");
        await loadScript("/cx3e/js/controller/keyboard.js");
        await loadScript("/cx3e/js/view/screen.js");
        await loadScript("/cx3e/js/controller/MemoryScreen.js");
        await loadScript("/cx3e/js/controller/equationScreen.js");
        await loadScript("/cx3e/js/controller/tripPlannerScreen.js");
        await loadScript("/cx3e/js/controller/calculatorScreen.js");
        await loadScript("/cx3e/js/controller/application.js");
        
        // Load jQuery
        await loadScript("/cx3e/js/view/jquery-3.2.1.min.js");
        
        // Load keyboard effects
        await loadScript("/cx3e/js/view/keyboard-effects.js");

        console.log("All CX3 scripts loaded successfully");

        // Initialize the app and jQuery events
        setTimeout(() => {
          // First initialize keyboard event handlers
          if (typeof (window as any).Keyboard !== "undefined" && 
              typeof (window as any).Keyboard.initialize === "function") {
            console.log("Calling Keyboard.initialize()...");
            (window as any).Keyboard.initialize();
          }

          // Initialize jQuery visual effects
          if (typeof (window as any).jQuery !== "undefined") {
            if (typeof (window as any).InitializeEvents === "function") {
              console.log("Calling InitializeEvents()...");
              (window as any).InitializeEvents();
            }
          }

          // Then initialize the Application (creates the real 'app' object and enables keyboard)
          if (typeof (window as any).Application !== "undefined" && 
              typeof (window as any).Application.initialize === "function") {
            console.log("Calling Application.initialize()...");
            (window as any).Application.initialize();
            
            console.log("Calculator initialized successfully!");
            console.log("Keyboard enabled:", (window as any).Keyboard?.enabled);
            
            // Add observer for active widget changes to ensure proper scrolling
            setTimeout(() => {
              const screen = document.getElementById('screen');
              if (screen) {
                // Check if menus are loaded (screen has widgets)
                const checkMenusLoaded = setInterval(() => {
                  const widgets = screen.querySelectorAll('.widget');
                  if (widgets.length > 0) {
                    console.log("Menus loaded, hiding loading screen");
                    setIsLoading(false);
                    clearInterval(checkMenusLoaded);
                  }
                }, 100);
                
                // Timeout after 5 seconds to prevent infinite loading
                setTimeout(() => {
                  clearInterval(checkMenusLoaded);
                  setIsLoading(false);
                }, 5000);
                const observer = new MutationObserver((mutations) => {
                  mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                      const target = mutation.target as HTMLElement;
                      if (target.classList.contains('widget') && target.classList.contains('active')) {
                        // Scroll active widget into view
                        target.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                          inline: 'nearest'
                        });
                      }
                    }
                  });
                });
                
                observer.observe(screen, {
                  attributes: true,
                  subtree: true,
                  attributeFilter: ['class']
                });
                
                // Also listen for focus events on widgets
                screen.addEventListener('focusin', (e) => {
                  const target = e.target as HTMLElement;
                  if (target.classList.contains('widget')) {
                    setTimeout(() => {
                      target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                        inline: 'nearest'
                      });
                    }, 100);
                  }
                });
              }
            }, 500);
          } else {
            console.error("Application.initialize not found!");
          }
        }, 300);

      } catch (err) {
        console.error("Failed loading CX3 scripts:", err);
      }
    }

    // Preload images
    function PreloadImages() {
      const preload_images = [
        "/cx3e/img/logo.png",
        "/cx3e/img/status_check_black.png",
        "/cx3e/img/status_check_white.png",
        "/cx3e/img/status_equals_black.png",
        "/cx3e/img/status_equals_white.png",
        "/cx3e/img/status_global_black.png",
        "/cx3e/img/status_global_white.png",
        "/cx3e/img/status_question_black.png",
        "/cx3e/img/status_question_white.png"
      ];
      const preload_image = new Image();
      for (const i in preload_images) {
        preload_image.src = preload_images[i];
      }
    }
    PreloadImages();

    // Device ready handler
    function onDeviceReady() {
      if (typeof (window as any).device !== "undefined") {
        if ((window as any).device.platform === "iOS" || (window as any).device.platform === "Android") {
          const options = document.getElementById("options");
          if (options) {
            options.style.display = "none";
          }
        }
      }
      setTimeout(function() {
        if (typeof (window as any).device !== "undefined" && (window as any).navigator?.splashscreen) {
          (window as any).navigator.splashscreen.hide();
        }
      }, 3000);
    }
    document.addEventListener("deviceready", onDeviceReady, false);

    // Initialize all scripts
    init();

    // Cleanup function
    return () => {
      document.removeEventListener("deviceready", onDeviceReady);
    };
  }, []);

  return (
    <>
      {/* Load CSS stylesheets */}
      <link rel="stylesheet" href="/cx3e/css/cx3.css" />
      <link rel="stylesheet" href="/cx3e/css/widgets.css" />
      <link rel="stylesheet" href="/cx3e/css/themes/standard.css" />
      <link rel="stylesheet" href="/cx3e/css/themes/night.css" />
      <link rel="stylesheet" href="/cx3e/css/themes/daylight.css" />
      <link rel="stylesheet" href="/cx3e/css/misc.css" />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .screen-loader {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          min-height: 200px;
        }
        .screen-loader-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(0, 0, 0, 0.1);
          border-top: 3px solid #333;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        .screen-loader-text {
          margin-top: 16px;
          font-size: 14px;
          color: #666;
        }
      `}} />

      {/* Override styles to ensure visibility */}
      <style dangerouslySetInnerHTML={{__html: `
        #cx3-root * {
          box-sizing: border-box;
        }
        #screen {
          display: block !important;
          min-height: 200px !important;
          padding: 10px 0px !important;
          max-height: 400px !important;
          overflow-y: auto !important;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          position: relative !important;
          z-index: 10 !important;
        }
        #screen::-webkit-scrollbar {
          display: none;
        }
        #cx3-window {
          display: block !important;
          position: relative !important;
          z-index: 1 !important;
        }
        #content {
          display: block !important;
          position: relative !important;
        }
        .widget {
          display: block !important;
          position: relative !important;
          z-index: auto !important;
          margin: 1px 0 !important;
          padding: 2px 5px !important;
          min-height: 24px !important;
          line-height: 20px !important;
        }
        .widget.active {
          z-index: 100 !important;
          position: relative !important;
          background-color: rgba(255, 255, 255, 0.9) !important;
          color: #000 !important;
          border: 2px solid #007bff !important;
          border-radius: 4px !important;
          box-shadow: 0 2px 8px rgba(0, 123, 255, 0.3) !important;
          transform: translateY(-1px) !important;
          margin: 2px 0 !important;
        }
        .widget:focus-within {
          z-index: 99 !important;
          background-color: rgba(255, 255, 255, 0.7) !important;
          border: 1px solid #007bff !important;
          border-radius: 3px !important;
        }
        #keypad {
          right: 8px;
          z-index: 50 !important;
        }
        /* Ensure active elements are visible and scrolled into view */
        .widget.active,
        .widget:focus-within {
          scroll-margin-top: 30px !important;
          scroll-margin-bottom: 30px !important;
        }
        /* Prevent overlapping of widgets */
        .widget + .widget {
          margin-top: 1px !important;
        }
        /* Improve visibility of menu items */
        .widget:not(.active) {
          opacity: 0.8 !important;
        }
        .widget.active {
          opacity: 1 !important;
        }
        /* Ensure proper stacking context */
        #screen > .widget {
          isolation: isolate !important;
        }
        .fieldname {
          margin-left:25px;
        }
      `}} />

      {/* Calculator container */}
      <div id="cx3-root" style={{ width: "100%", minHeight: "600px" ,scale:0.8}}>
    <div id="templates" className="hidden">
        <div className="widget">
            <var className="fieldname"></var>
            <var className="unit"></var>
            <var className="value"></var>
        </div>
        {/* Can't have white space in this next part otherwise it messes up the pseudo-fixed spacing */}
          <div className="widget cx3-timer">
            <span className="sign"></span>
            <span className="hours"></span>
            <span className="hours"></span>
            <span className="filler">:</span>
            <span className="minutes"></span>
            <span className="minutes"></span>
            <span className="filler">:</span>
            <span className="seconds"></span>
            <span className="seconds"></span>
            <span className="sign"></span>
        </div>
        <div className="widget timer-labels">
            <div className="hours">Hours</div>
            <div className="seconds">Secs</div>
            <div className="minutes">Mins</div>
        </div>
    </div>
        <div id="content" className="theme-standard" style={{width:"auto"}}>
        <div id="cx3-window">
            <div id="status-bar">
              <div id="status-bar-title">E6-B</div>
              <div id="status-bar-battery">BATT</div>
              <div id="status-bar-clock">12:00</div>
            </div>
            <div id="subtitle">subtitle</div>
            <div id="screen">
              {isLoading && (
                <div className="screen-loader">
                  <div className="screen-loader-spinner"></div>
                  <div className="screen-loader-text">Loading menus...</div>
                </div>
              )}
            </div>
        </div>
        <div id="keypad">
            <div id="flight-calculator-button-wrapper" className="flight-calculator-buttons">
                <div data-row="6" data-col="0" id="btn-flt" className="flight-calculator-button flight-calculator-button-flt flight-calculator-button-row-1 flight-calculator-button-column-1"></div>
                <div data-row="6" data-col="1" id="btn-plan" className="flight-calculator-button flight-calculator-button-plan flight-calculator-button-row-1 flight-calculator-button-column-2"></div>
                <div data-row="6" data-col="2" id="btn-up" className="flight-calculator-button flight-calculator-button-up flight-calculator-button-row-1 flight-calculator-button-column-3"></div>
                <div data-row="6" data-col="3" id="btn-timer" className="flight-calculator-button flight-calculator-button-timer flight-calculator-button-row-1 flight-calculator-button-column-4"></div>
                <div data-row="6" data-col="4" id="btn-calc" className="flight-calculator-button flight-calculator-button-calc flight-calculator-button-row-1 flight-calculator-button-column-5"></div>

                <div data-row="5" data-col="0" id="btn-back" className="flight-calculator-button flight-calculator-button-back flight-calculator-button-row-2 flight-calculator-button-column-1"></div>
                <div data-row="5" data-col="1" id="btn-star" className="flight-calculator-button flight-calculator-button-star flight-calculator-button-row-2 flight-calculator-button-column-2"></div>
                <div data-row="5" data-col="2" id="btn-square" className="flight-calculator-button flight-calculator-button-square flight-calculator-button-row-2 flight-calculator-button-column-3"></div>
                <div data-row="5" data-col="3" id="btn-wb" className="flight-calculator-button flight-calculator-button-wb flight-calculator-button-row-2 flight-calculator-button-column-4"></div>
                <div data-row="5" data-col="4" id="btn-set" className="flight-calculator-button flight-calculator-button-set flight-calculator-button-row-2 flight-calculator-button-column-5"></div>

                <div data-row="4" data-col="0" id="btn-m" className="flight-calculator-button flight-calculator-button-m flight-calculator-button-row-3 flight-calculator-button-column-1"></div>
                <div data-row="4" data-col="1" id="btn-setunit" className="flight-calculator-button flight-calculator-button-setunit flight-calculator-button-row-3 flight-calculator-button-column-2"></div>
                <div data-row="4" data-col="2" id="btn-down" className="flight-calculator-button flight-calculator-button-down flight-calculator-button-row-3 flight-calculator-button-column-3"></div>
                <div data-row="4" data-col="3" id="btn-convunit" className="flight-calculator-button flight-calculator-button-convunit flight-calculator-button-row-3 flight-calculator-button-column-4"></div>
                <div data-row="4" data-col="4" id="btn-divide" className="flight-calculator-button flight-calculator-button-divide flight-calculator-button-row-3 flight-calculator-button-column-5"></div>

                <div data-row="3" data-col="0" id="btn-c" className="flight-calculator-button flight-calculator-button-c flight-calculator-button-row-4 flight-calculator-button-column-1"></div>
                <div data-row="3" data-col="1" id="btn-7" className="flight-calculator-button flight-calculator-button-7 flight-calculator-button-row-4 flight-calculator-button-column-2"></div>
                <div data-row="3" data-col="2" id="btn-8" className="flight-calculator-button flight-calculator-button-8 flight-calculator-button-row-4 flight-calculator-button-column-3"></div>
                <div data-row="3" data-col="3" id="btn-9" className="flight-calculator-button flight-calculator-button-9 flight-calculator-button-row-4 flight-calculator-button-column-4"></div>
                <div data-row="3" data-col="4" id="btn-x" className="flight-calculator-button flight-calculator-button-x flight-calculator-button-row-4 flight-calculator-button-column-5"></div>

                <div data-row="2" data-col="0" id="btn-bksp" className="flight-calculator-button flight-calculator-button-bksp flight-calculator-button-row-5 flight-calculator-button-column-1"></div>
                <div data-row="2" data-col="1" id="btn-4" className="flight-calculator-button flight-calculator-button-4 flight-calculator-button-row-5 flight-calculator-button-column-2"></div>
                <div data-row="2" data-col="2" id="btn-5" className="flight-calculator-button flight-calculator-button-5 flight-calculator-button-row-5 flight-calculator-button-column-3"></div>
                <div data-row="2" data-col="3" id="btn-6" className="flight-calculator-button flight-calculator-button-6 flight-calculator-button-row-5 flight-calculator-button-column-4"></div>
                <div data-row="2" data-col="4" id="btn-minus" className="flight-calculator-button flight-calculator-button-minus flight-calculator-button-row-5 flight-calculator-button-column-5"></div>

                <div data-row="1" data-col="0" id="btn-colon" className="flight-calculator-button flight-calculator-button-colon flight-calculator-button-row-6 flight-calculator-button-column-1"></div>
                <div data-row="1" data-col="1" id="btn-1" className="flight-calculator-button flight-calculator-button-1 flight-calculator-button-row-6 flight-calculator-button-column-2"></div>
                <div data-row="1" data-col="2" id="btn-2" className="flight-calculator-button flight-calculator-button-2 flight-calculator-button-row-6 flight-calculator-button-column-3"></div>
                <div data-row="1" data-col="3" id="btn-3" className="flight-calculator-button flight-calculator-button-3 flight-calculator-button-row-6 flight-calculator-button-column-4"></div>
                <div data-row="1" data-col="4" id="btn-plus" className="flight-calculator-button flight-calculator-button-plus flight-calculator-button-row-6 flight-calculator-button-column-5"></div>

                <div data-row="0" data-col="0" id="btn-plusminus" className="flight-calculator-button flight-calculator-button-plusminus flight-calculator-button-row-7 flight-calculator-button-column-1"></div>
                <div data-row="0" data-col="1" id="btn-decimal" className="flight-calculator-button flight-calculator-button-decimal flight-calculator-button-row-7 flight-calculator-button-column-2"></div>
                <div data-row="0" data-col="2" id="btn-0" className="flight-calculator-button flight-calculator-button-0 flight-calculator-button-row-7 flight-calculator-button-column-3"></div>
                <div data-row="0" data-col="3" id="btn-root" className="flight-calculator-button flight-calculator-button-root flight-calculator-button-row-7 flight-calculator-button-column-4"></div>
                <div data-row="0" data-col="4" id="btn-equals" className="flight-calculator-button flight-calculator-button-equals flight-calculator-button-row-7 flight-calculator-button-column-5"></div>
            </div>
        </div>
    </div>

    <div id="options">
          <a id="blob_link" href="" download="DATA.CX3" style={{ display: "none" }}>
            Save Config
          </a>
        <form id="fops_form">
            <input id="file_input" type="file" style={{ display: "none" }} />
        </form>
    </div>
      </div>
    </>
  );
}