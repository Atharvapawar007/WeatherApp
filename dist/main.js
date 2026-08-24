/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.push([module.id, "@import url(https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap);"]);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* =========================================================
   RESET & GLOBAL STYLES
   ========================================================= */

*,
*::before,
*::after {
  box-sizing: border-box;
}

*:not(dialog) {
  margin: 0;
}

html {
  height: 100%;
}

body {
  min-height: 100vh;

  font-family: 'Roboto', sans-serif;
  line-height: 1.5;

  background-color: #f1f7fb;
  color: #172b3a;

  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
}

button,
input {
  font: inherit;
}


/* =========================================================
   SCROLLBAR
   ========================================================= */

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #e5eef4;
}

::-webkit-scrollbar-thumb {
  background: #7aa9c2;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #5f91ac;
}


/* =========================================================
   HEADER
   ========================================================= */

header {
  position: sticky;
  top: 0;
  z-index: 1000;

  height: 72px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 32px;

  background-color: #163b50;

  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}


/* =========================================================
   LOGO
   ========================================================= */

.logo {
  display: flex;
  align-items: center;

  gap: 12px;

  color: #ffffff;
}

.logo img {
  width: 42px;
  height: 42px;
}

.logo h1 {
  font-size: 25px;
  font-weight: 700;
}


/* =========================================================
   SEARCH FORM
   ========================================================= */

#search-form {
  display: flex;
  align-items: center;

  gap: 10px;
}

#city-input {
  width: 260px;

  padding: 10px 14px;

  border: none;
  border-radius: 7px;

  background-color: #ffffff;
  color: #172b3a;

  outline: none;
}

#city-input::placeholder {
  color: #7a8d99;
}

#city-input:focus {
  box-shadow: 0 0 0 3px rgba(112, 190, 217, 0.35);
}

#search-form button {
  padding: 10px 18px;

  border: none;
  border-radius: 7px;

  background-color: #62c3df;
  color: #ffffff;

  cursor: pointer;

  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

#search-form button:hover {
  background-color: #4eb1ce;
}

#search-form button:active {
  transform: scale(0.97);
}


/* =========================================================
   TEMPERATURE UNIT TOGGLE
   ========================================================= */

.temperature-toggle {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  gap: 8px;

  margin: 15px 30px 0 0;

  font-size: 14px;
  font-weight: 600;

  color: #163b50;
}


/* Toggle switch container */

.switch {
  position: relative;

  display: inline-block;

  width: 46px;
  height: 24px;
}


/* Hide the default checkbox */

.switch input {
  opacity: 0;

  width: 0;
  height: 0;
}


/* Toggle background */

.slider {
  position: absolute;
  inset: 0;

  cursor: pointer;

  background-color: #b8c8d1;

  border-radius: 24px;

  transition: 0.3s;
}


/* Toggle knob */

.slider::before {
  content: '';

  position: absolute;

  width: 18px;
  height: 18px;

  top: 3px;
  left: 3px;

  background-color: #ffffff;

  border-radius: 50%;

  transition: 0.3s;
}


/* Toggle background when checked */

.switch input:checked + .slider {
  background-color: #163b50;
}


/* Move knob when checked */

.switch input:checked + .slider::before {
  transform: translateX(22px);
}


/* =========================================================
   MAIN CONTENT
   ========================================================= */

main {
  width: 900px;
  max-width: calc(100% - 40px);

  margin: 0 auto;

  padding: 55px 0 70px;
}


/* =========================================================
   TODAY'S WEATHER
   ========================================================= */

#weather-container {
  width: 100%;

  padding: 35px 40px;

  background-color: #ffffff;

  border: 1px solid #e0ebf1;
  border-radius: 14px;

  box-shadow: 0 8px 25px rgba(38, 75, 94, 0.08);
}


/* City name */

#city-name {
  margin-bottom: 30px;

  text-align: center;

  font-size: 32px;
  font-weight: 700;

  color: #163b50;
}


/* Weather information container */

.weather-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}


/* =========================================================
   CURRENT TEMPERATURE
   ========================================================= */

.temperature {
  text-align: center;
}

#temperature {
  font-size: 52px;
  font-weight: 700;

  color: #163b50;
}

#condition {
  margin-top: 2px;

  font-size: 19px;

  color: #587080;
}


/* =========================================================
   WEATHER DETAILS
   ========================================================= */

.details {
  width: 100%;

  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: center;

  margin-top: 30px;

  font-size: 16px;
  font-weight: 500;

  color: #435d6b;
}

.details span {
  font-weight: 500;

  color: #163b50;
}


/* =========================================================
   FORECAST SECTION
   ========================================================= */

#forecast {
  margin-top: 42px;
}

#forecast > h2 {
  margin-bottom: 20px;

  font-size: 24px;
  font-weight: 700;

  color: #163b50;
}


/* =========================================================
   FORECAST GRID
   ========================================================= */

#forecast-grid {
  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 18px;
}


/* =========================================================
   FORECAST CARD
   ========================================================= */

.forecast-card {
  min-height: 165px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background-color: #ffffff;

  border: 1px solid #e0ebf1;
  border-radius: 12px;

  text-align: center;

  box-shadow: 0 6px 18px rgba(38, 75, 94, 0.06);

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.forecast-card:hover {
  transform: translateY(-3px);

  box-shadow: 0 10px 25px rgba(38, 75, 94, 0.11);
}


/* Forecast day */

.forecast-card h3 {
  margin-bottom: 8px;

  font-size: 18px;
  font-weight: 700;

  color: #163b50;
}


/* Forecast condition */

.forecast-condition {
  margin-bottom: 8px;

  font-size: 15px;

  color: #647c89;
}


/* Forecast temperature */

.forecast-temperature {
  font-size: 28px;
  font-weight: 700;

  color: #163b50;
}


/* =========================================================
   ERROR MODAL
   ========================================================= */

#error-modal {
  width: 400px;

  padding: 0;

  border: none;
  border-radius: 12px;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}


/* Dark overlay behind the modal */

#error-modal::backdrop {
  background: rgba(0, 0, 0, 0.5);
}


/* Modal content */

.error-modal-content {
  padding: 30px;

  text-align: center;
}


/* Modal heading */

.error-modal-content h2 {
  margin-bottom: 10px;

  font-size: 24px;
}


/* Modal message */

.error-modal-content p {
  margin-bottom: 25px;

  font-size: 16px;
}


/* Modal close button */

#error-modal button {
  padding: 10px 24px;

  border: none;
  border-radius: 6px;

  background-color: #163b50;
  color: #ffffff;

  cursor: pointer;

  font-size: 15px;
  font-weight: 600;

  transition: background-color 0.2s ease;
}

#error-modal button:hover {
  background-color: #24566f;
}


/* =========================================================
   LOADING OVERLAY
   ========================================================= */

.loader-overlay {
  position: fixed;
  inset: 0;

  z-index: 2000;

  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: rgba(255, 255, 255, 0.8);
}


/* Show the loader */

.loader-overlay.active {
  display: flex;
}


/* =========================================================
   LOADING SPINNER
   ========================================================= */

.loader {
  width: 45px;
  height: 45px;

  border: 5px solid #d9d9d9;
  border-top-color: #163b50;

  border-radius: 50%;

  animation: spin 0.8s linear infinite;
}


/* Loading message */

.loader-overlay p {
  margin-top: 15px;

  font-size: 16px;
  font-weight: 600;

  color: #163b50;
}


/* Spinner animation */

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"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","sourcesContent":["@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');\n\n/* =========================================================\n   RESET & GLOBAL STYLES\n   ========================================================= */\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n*:not(dialog) {\n  margin: 0;\n}\n\nhtml {\n  height: 100%;\n}\n\nbody {\n  min-height: 100vh;\n\n  font-family: 'Roboto', sans-serif;\n  line-height: 1.5;\n\n  background-color: #f1f7fb;\n  color: #172b3a;\n\n  -webkit-font-smoothing: antialiased;\n}\n\nimg {\n  display: block;\n  max-width: 100%;\n}\n\nbutton,\ninput {\n  font: inherit;\n}\n\n\n/* =========================================================\n   SCROLLBAR\n   ========================================================= */\n\n::-webkit-scrollbar {\n  width: 10px;\n}\n\n::-webkit-scrollbar-track {\n  background: #e5eef4;\n}\n\n::-webkit-scrollbar-thumb {\n  background: #7aa9c2;\n  border-radius: 10px;\n}\n\n::-webkit-scrollbar-thumb:hover {\n  background: #5f91ac;\n}\n\n\n/* =========================================================\n   HEADER\n   ========================================================= */\n\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n\n  height: 72px;\n\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n\n  padding: 0 32px;\n\n  background-color: #163b50;\n\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);\n}\n\n\n/* =========================================================\n   LOGO\n   ========================================================= */\n\n.logo {\n  display: flex;\n  align-items: center;\n\n  gap: 12px;\n\n  color: #ffffff;\n}\n\n.logo img {\n  width: 42px;\n  height: 42px;\n}\n\n.logo h1 {\n  font-size: 25px;\n  font-weight: 700;\n}\n\n\n/* =========================================================\n   SEARCH FORM\n   ========================================================= */\n\n#search-form {\n  display: flex;\n  align-items: center;\n\n  gap: 10px;\n}\n\n#city-input {\n  width: 260px;\n\n  padding: 10px 14px;\n\n  border: none;\n  border-radius: 7px;\n\n  background-color: #ffffff;\n  color: #172b3a;\n\n  outline: none;\n}\n\n#city-input::placeholder {\n  color: #7a8d99;\n}\n\n#city-input:focus {\n  box-shadow: 0 0 0 3px rgba(112, 190, 217, 0.35);\n}\n\n#search-form button {\n  padding: 10px 18px;\n\n  border: none;\n  border-radius: 7px;\n\n  background-color: #62c3df;\n  color: #ffffff;\n\n  cursor: pointer;\n\n  transition:\n    background-color 0.2s ease,\n    transform 0.2s ease;\n}\n\n#search-form button:hover {\n  background-color: #4eb1ce;\n}\n\n#search-form button:active {\n  transform: scale(0.97);\n}\n\n\n/* =========================================================\n   TEMPERATURE UNIT TOGGLE\n   ========================================================= */\n\n.temperature-toggle {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n\n  gap: 8px;\n\n  margin: 15px 30px 0 0;\n\n  font-size: 14px;\n  font-weight: 600;\n\n  color: #163b50;\n}\n\n\n/* Toggle switch container */\n\n.switch {\n  position: relative;\n\n  display: inline-block;\n\n  width: 46px;\n  height: 24px;\n}\n\n\n/* Hide the default checkbox */\n\n.switch input {\n  opacity: 0;\n\n  width: 0;\n  height: 0;\n}\n\n\n/* Toggle background */\n\n.slider {\n  position: absolute;\n  inset: 0;\n\n  cursor: pointer;\n\n  background-color: #b8c8d1;\n\n  border-radius: 24px;\n\n  transition: 0.3s;\n}\n\n\n/* Toggle knob */\n\n.slider::before {\n  content: '';\n\n  position: absolute;\n\n  width: 18px;\n  height: 18px;\n\n  top: 3px;\n  left: 3px;\n\n  background-color: #ffffff;\n\n  border-radius: 50%;\n\n  transition: 0.3s;\n}\n\n\n/* Toggle background when checked */\n\n.switch input:checked + .slider {\n  background-color: #163b50;\n}\n\n\n/* Move knob when checked */\n\n.switch input:checked + .slider::before {\n  transform: translateX(22px);\n}\n\n\n/* =========================================================\n   MAIN CONTENT\n   ========================================================= */\n\nmain {\n  width: 900px;\n  max-width: calc(100% - 40px);\n\n  margin: 0 auto;\n\n  padding: 55px 0 70px;\n}\n\n\n/* =========================================================\n   TODAY'S WEATHER\n   ========================================================= */\n\n#weather-container {\n  width: 100%;\n\n  padding: 35px 40px;\n\n  background-color: #ffffff;\n\n  border: 1px solid #e0ebf1;\n  border-radius: 14px;\n\n  box-shadow: 0 8px 25px rgba(38, 75, 94, 0.08);\n}\n\n\n/* City name */\n\n#city-name {\n  margin-bottom: 30px;\n\n  text-align: center;\n\n  font-size: 32px;\n  font-weight: 700;\n\n  color: #163b50;\n}\n\n\n/* Weather information container */\n\n.weather-info {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n\n/* =========================================================\n   CURRENT TEMPERATURE\n   ========================================================= */\n\n.temperature {\n  text-align: center;\n}\n\n#temperature {\n  font-size: 52px;\n  font-weight: 700;\n\n  color: #163b50;\n}\n\n#condition {\n  margin-top: 2px;\n\n  font-size: 19px;\n\n  color: #587080;\n}\n\n\n/* =========================================================\n   WEATHER DETAILS\n   ========================================================= */\n\n.details {\n  width: 100%;\n\n  display: flex;\n  flex-direction: row;\n  justify-content: space-evenly;\n  align-items: center;\n\n  margin-top: 30px;\n\n  font-size: 16px;\n  font-weight: 500;\n\n  color: #435d6b;\n}\n\n.details span {\n  font-weight: 500;\n\n  color: #163b50;\n}\n\n\n/* =========================================================\n   FORECAST SECTION\n   ========================================================= */\n\n#forecast {\n  margin-top: 42px;\n}\n\n#forecast > h2 {\n  margin-bottom: 20px;\n\n  font-size: 24px;\n  font-weight: 700;\n\n  color: #163b50;\n}\n\n\n/* =========================================================\n   FORECAST GRID\n   ========================================================= */\n\n#forecast-grid {\n  display: grid;\n\n  grid-template-columns: repeat(3, 1fr);\n\n  gap: 18px;\n}\n\n\n/* =========================================================\n   FORECAST CARD\n   ========================================================= */\n\n.forecast-card {\n  min-height: 165px;\n\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n\n  padding: 20px;\n\n  background-color: #ffffff;\n\n  border: 1px solid #e0ebf1;\n  border-radius: 12px;\n\n  text-align: center;\n\n  box-shadow: 0 6px 18px rgba(38, 75, 94, 0.06);\n\n  transition:\n    transform 0.2s ease,\n    box-shadow 0.2s ease;\n}\n\n.forecast-card:hover {\n  transform: translateY(-3px);\n\n  box-shadow: 0 10px 25px rgba(38, 75, 94, 0.11);\n}\n\n\n/* Forecast day */\n\n.forecast-card h3 {\n  margin-bottom: 8px;\n\n  font-size: 18px;\n  font-weight: 700;\n\n  color: #163b50;\n}\n\n\n/* Forecast condition */\n\n.forecast-condition {\n  margin-bottom: 8px;\n\n  font-size: 15px;\n\n  color: #647c89;\n}\n\n\n/* Forecast temperature */\n\n.forecast-temperature {\n  font-size: 28px;\n  font-weight: 700;\n\n  color: #163b50;\n}\n\n\n/* =========================================================\n   ERROR MODAL\n   ========================================================= */\n\n#error-modal {\n  width: 400px;\n\n  padding: 0;\n\n  border: none;\n  border-radius: 12px;\n\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\n}\n\n\n/* Dark overlay behind the modal */\n\n#error-modal::backdrop {\n  background: rgba(0, 0, 0, 0.5);\n}\n\n\n/* Modal content */\n\n.error-modal-content {\n  padding: 30px;\n\n  text-align: center;\n}\n\n\n/* Modal heading */\n\n.error-modal-content h2 {\n  margin-bottom: 10px;\n\n  font-size: 24px;\n}\n\n\n/* Modal message */\n\n.error-modal-content p {\n  margin-bottom: 25px;\n\n  font-size: 16px;\n}\n\n\n/* Modal close button */\n\n#error-modal button {\n  padding: 10px 24px;\n\n  border: none;\n  border-radius: 6px;\n\n  background-color: #163b50;\n  color: #ffffff;\n\n  cursor: pointer;\n\n  font-size: 15px;\n  font-weight: 600;\n\n  transition: background-color 0.2s ease;\n}\n\n#error-modal button:hover {\n  background-color: #24566f;\n}\n\n\n/* =========================================================\n   LOADING OVERLAY\n   ========================================================= */\n\n.loader-overlay {\n  position: fixed;\n  inset: 0;\n\n  z-index: 2000;\n\n  display: none;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n\n  background: rgba(255, 255, 255, 0.8);\n}\n\n\n/* Show the loader */\n\n.loader-overlay.active {\n  display: flex;\n}\n\n\n/* =========================================================\n   LOADING SPINNER\n   ========================================================= */\n\n.loader {\n  width: 45px;\n  height: 45px;\n\n  border: 5px solid #d9d9d9;\n  border-top-color: #163b50;\n\n  border-radius: 50%;\n\n  animation: spin 0.8s linear infinite;\n}\n\n\n/* Loading message */\n\n.loader-overlay p {\n  margin-top: 15px;\n\n  font-size: 16px;\n  font-weight: 600;\n\n  color: #163b50;\n}\n\n\n/* Spinner animation */\n\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ },

/***/ "./src/appController.js"
/*!******************************!*\
  !*** ./src/appController.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _day__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./day */ "./src/day.js");


function AppController() {
  // Stores all weather data as Day objects
  let days = [];

  // --------------------------------------------------
  // DAY MANAGEMENT
  // --------------------------------------------------

  // Create a new Day object from the provided weather data
  // and add it to the days collection.
  function addDay(
    date,
    temperature,
    condition,
    feelslike,
    humidity,
    windspeed
  ) {
    const day = new _day__WEBPACK_IMPORTED_MODULE_0__["default"](
      date,
      temperature,
      condition,
      feelslike,
      humidity,
      windspeed
    );

    days.push(day);
  }

  // Return a copy of the days array so the original
  // collection cannot be directly modified from outside.
  function getDays() {
    const newDays = days.map((day) => day);
    return newDays;
  }

  // Remove all stored weather data.
  // Used when searching for a new city or refreshing
  // the current weather information.
  function resetDays() {
    days = [];
  }

  // Expose only the functions required by other modules.
  return {
    addDay,
    getDays,
    resetDays,
  };
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AppController);

/***/ },

/***/ "./src/day.js"
/*!********************!*\
  !*** ./src/day.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// Map JavaScript's numeric day index (0–6)
// to the corresponding day name.
const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function Day(date, temperature, condition, feelslike, humidity, windspeed) {
  // Convert the API date string into a JavaScript Date object
  // so that we can determine the day of the week.
  const day = new Date(date);

  // getDay() returns:
  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday.
  const weekDay = day.getDay();

  // --------------------------------------------------
  // GETTERS
  // --------------------------------------------------

  // Return the date associated with this weather record.
  function getDate() {
    return date;
  }

  // Return the name of the day of the week.
  function getWeekDay() {
    return days[weekDay];
  }

  // Return the temperature for this day.
  function getTemperature() {
    return temperature;
  }

  // Return the weather condition for this day.
  function getCondition() {
    return condition;
  }

  // Return the "feels like" temperature for this day.
  function getFeelsLike() {
    return feelslike;
  }

  // Return the humidity percentage for this day.
  function getHumidity() {
    return humidity;
  }

  // Return the wind speed for this day.
  function getWindspeed() {
    return windspeed;
  }

  // Expose only the getter functions so that the
  // weather data remains private and cannot be
  // directly modified from outside the Day object.
  return {
    getDate,
    getWeekDay,
    getTemperature,
    getCondition,
    getFeelsLike,
    getHumidity,
    getWindspeed,
  };
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Day);

/***/ },

/***/ "./src/displayController.js"
/*!**********************************!*\
  !*** ./src/displayController.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _appController__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./appController */ "./src/appController.js");
/* harmony import */ var _assets_weatherIcon_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/weatherIcon.svg */ "./src/assets/weatherIcon.svg");



function DisplayController() {
  // ==================================================
  // DOM ELEMENTS
  // ==================================================

  // Search form elements
  const input = document.querySelector('input');
  const searchButton = document.querySelector('#search-form > button');

  // Main page elements
  const main = document.querySelector('main');
  const logo = document.querySelector('img');

  // Temperature unit toggle
  const toggle = document.querySelector('#temperature-toggle');

  // Error modal elements
  const errorModal = document.querySelector('#error-modal');
  const closeErrorModalButton = document.querySelector(
    '#close-error-modal'
  );

  // Loading overlay
  const loader = document.querySelector('#loader');

  // Set the weather app logo
  logo.src = _assets_weatherIcon_svg__WEBPACK_IMPORTED_MODULE_1__;


  // ==================================================
  // APPLICATION STATE
  // ==================================================

  // Stores the raw response received from the API
  let data = null;

  // Stores the AppController instance responsible
  // for managing Day objects
  let appController = null;

  // Stores the name of the currently searched city
  let cityName = '';

  // Fahrenheit is the default temperature unit
  let unit = 'Fahrenheit';


  // ==================================================
  // TEMPERATURE CONVERSION
  // ==================================================

  // Convert Celsius to Fahrenheit and round the
  // result to a maximum of one decimal place.
  function celsiusToFahrenheit(celsius) {
    return Number(((celsius * 9) / 5 + 32).toFixed(1));
  }

  // Convert Fahrenheit to Celsius and round the
  // result to a maximum of one decimal place.
  function fahrenheitToCelsius(fahrenheit) {
    return Number((((fahrenheit - 32) * 5) / 9).toFixed(1));
  }


  // ==================================================
  // LOADER
  // ==================================================

  // Display the loading overlay while the API request
  // is being processed.
  function showLoader() {
    loader.classList.add('active');
  }

  // Hide the loading overlay once the API request
  // has finished.
  function hideLoader() {
    loader.classList.remove('active');
  }


  // ==================================================
  // TEMPERATURE FORMATTING
  // ==================================================

  // Convert all temperatures currently displayed on
  // the page when the user switches temperature units.
  function formatTemperature() {
    const temperatureFields = document.querySelectorAll(
      '.forecast-temperature, #temperature'
    );

    temperatureFields.forEach((temperatureField) => {
      // Extract the numeric temperature from the
      // existing text, e.g. "77°F" → 77.
      const previousTemperature = temperatureField.textContent;
      const previousValue = parseFloat(previousTemperature);

      // Convert the displayed value based on the
      // currently selected temperature unit.
      if (unit === 'Fahrenheit') {
        temperatureField.textContent =
          `${celsiusToFahrenheit(previousValue)}°F`;
      } else {
        temperatureField.textContent =
          `${fahrenheitToCelsius(previousValue)}°C`;
      }
    });
  }


  // ==================================================
  // DATA MANAGEMENT
  // ==================================================

  // Clear all currently displayed weather information
  // and reset the application state.
  function refresh() {
    cityName = '';
    data = null;

    appController.resetDays();

    main.innerHTML = '';
  }

  // Fetch weather information for the specified city
  // from the Visual Crossing Weather API.
  async function createDataObject(cityName) {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=us&key=${"VA8ZDM5Z3LVEM7FRV23EZRVL6&"}&contentType=json`
    );

    // fetch() only rejects on network-level failures.
    // Check response.ok to catch HTTP errors such as
    // 400, 404, or 500.
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    // Convert the API response into a JavaScript object.
    data = await response.json();
  }

  // Convert the raw API response into Day objects
  // managed by AppController.
  function createBackend() {
    if (data === null) {
      return;
    }

    // Store the city name returned by the API.
    cityName = data.address;

    // Create a Day object for every forecast day.
    data.days.forEach((day) => {
      const date = day.datetime;
      const temperature = day.temp;
      const condition = day.conditions;
      const feelslike = day.feelslike;
      const humidity = day.humidity;
      const windspeed = day.windspeed;

      appController.addDay(
        date,
        temperature,
        condition,
        feelslike,
        humidity,
        windspeed
      );
    });
  }


  // ==================================================
  // PAGE RENDERING
  // ==================================================

  // Render today's weather and the upcoming forecast
  // using the data stored in AppController.
  function renderPage() {
    if (data === null) {
      return;
    }

    const days = appController.getDays();
    const today = days[0];

    // Every new search starts with Fahrenheit as the
    // default display unit.
    toggle.checked = true;
    unit = 'Fahrenheit';


    // ----------------------------------------------
    // TODAY'S WEATHER DATA
    // ----------------------------------------------

    const temperature = today.getTemperature();
    const condition = today.getCondition();
    const feelslike = today.getFeelsLike();
    const humidity = today.getHumidity();
    const windspeed = today.getWindspeed();


    // ----------------------------------------------
    // TODAY'S WEATHER CARD
    // ----------------------------------------------

    const todayCard = document.createElement('section');

    todayCard.id = 'weather-container';

    todayCard.innerHTML = `
      <h2 id="city-name">${cityName}</h2>

      <div class="weather-info">
        <div class="temperature">
          <p id="temperature">${temperature}°F</p>
          <p id="condition">${condition}</p>
        </div>

        <div class="details">
          <p>Feels like: <span id="feels-like">${feelslike}°F</span></p>
          <p>Humidity: <span id="humidity">${humidity}%</span></p>
          <p>Wind: <span id="wind">${windspeed} km/h</span></p>
        </div>
      </div>
    `;

    main.appendChild(todayCard);


    // ----------------------------------------------
    // FORECAST SECTION
    // ----------------------------------------------

    const forecastSection = document.createElement('section');

    forecastSection.innerHTML = `
      <section id="forecast">
        <h2>9-Day Forecast</h2>

        <div id="forecast-grid"></div>
      </section>
    `;

    main.appendChild(forecastSection);

    const forecastGrid =
      forecastSection.querySelector('#forecast-grid');


    // ----------------------------------------------
    // FORECAST CARDS
    // ----------------------------------------------

    // The first Day object represents today.
    // Therefore, start rendering from index 1.
    //
    // The loop currently renders the desired number
    // of upcoming forecast days.
    for (let i = 1; i < days.length - 5; i++) {
      // Display "Tomorrow" for the first forecast day.
      // All subsequent days use their actual weekday.
      const weekDay =
        i !== 1 ? days[i].getWeekDay() : 'Tomorrow';

      const condition = days[i].getCondition();
      const temperature = days[i].getTemperature();

      const forecastCard = document.createElement('div');

      forecastCard.classList.add('forecast-card');

      forecastCard.innerHTML = `
        <h3>${weekDay}</h3>
        <p class="forecast-condition">${condition}</p>
        <p class="forecast-temperature">${temperature}°F</p>
      `;

      forecastGrid.appendChild(forecastCard);
    }
  }


  // ==================================================
  // EVENT LISTENERS
  // ==================================================

  function addEventListeners() {
    // ----------------------------------------------
    // SEARCH BUTTON
    // ----------------------------------------------

    // Fetch and display weather information when the
    // user clicks the Search button.
    searchButton.addEventListener('click', async () => {
      // Do nothing if the search field is empty.
      if (input.value === '') {
        return;
      }

      // Show the loader before starting the API request.
      showLoader();

      try {
        // Remove the previous weather information.
        refresh();

        // Fetch weather information for the searched city.
        await createDataObject(input.value);

        // Convert API data into Day objects.
        createBackend();

        // Display the newly fetched weather information.
        renderPage();
      } catch {
        // Display the error modal if something goes wrong
        // while fetching or processing the weather data.
        errorModal.showModal();
      } finally {
        // Always hide the loader regardless of whether
        // the request succeeds or fails.
        hideLoader();

        // Clear the search field after the request finishes.
        input.value = '';
      }
    });


    // ----------------------------------------------
    // TEMPERATURE UNIT TOGGLE
    // ----------------------------------------------

    // Switch between Fahrenheit and Celsius whenever
    // the user changes the toggle.
    toggle.addEventListener('change', () => {
      if (unit === 'Fahrenheit') {
        unit = 'Celsius';
      } else {
        unit = 'Fahrenheit';
      }

      // Update all temperatures currently displayed.
      formatTemperature();
    });


    // ----------------------------------------------
    // ERROR MODAL
    // ----------------------------------------------

    // Close the error modal and clear the current
    // weather data when the user clicks OK.
    closeErrorModalButton.addEventListener('click', () => {
      refresh();
      errorModal.close();
    });
  }


  // ==================================================
  // INITIALIZATION
  // ==================================================

  // Create the AppController responsible for managing
  // all Day objects in the application.
  function init() {
    appController = new _appController__WEBPACK_IMPORTED_MODULE_0__["default"]();
  }


  // ==================================================
  // PUBLIC METHODS
  // ==================================================

  // Expose only the functions needed by index.js.
  return {
    init,
    addEventListeners,
  };
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DisplayController);

/***/ },

/***/ "./src/assets/weatherIcon.svg"
/*!************************************!*\
  !*** ./src/assets/weatherIcon.svg ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "a9f1befa7c1f8bf8d8e7.svg";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _displayController__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./displayController */ "./src/displayController.js");
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.css */ "./src/style.css");



const displayController = (0,_displayController__WEBPACK_IMPORTED_MODULE_0__["default"])();
displayController.init();
displayController.addEventListeners();

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUMwRztBQUNqQjtBQUN6Riw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GLCtHQUErRyxJQUFJLGtCQUFrQjtBQUNySTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBOztBQUVBOztBQUVBOztBQUVBO0FBQ0E7OztBQUdBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7OztBQUdBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7O0FBR0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7O0FBR0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDLE9BQU8saUZBQWlGLFFBQVEsUUFBUSxZQUFZLE9BQU8sS0FBSyxVQUFVLE1BQU0sS0FBSyxVQUFVLE1BQU0sS0FBSyxhQUFhLGFBQWEsY0FBYyxhQUFhLFlBQVksWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLE9BQU8sTUFBTSxVQUFVLE9BQU8sTUFBTSxRQUFRLE1BQU0sVUFBVSxNQUFNLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLFFBQVEsTUFBTSxRQUFRLE1BQU0sWUFBWSxXQUFXLFdBQVcsV0FBVyxVQUFVLFlBQVksY0FBYyxZQUFZLGFBQWEsYUFBYSxRQUFRLE1BQU0sUUFBUSxNQUFNLFVBQVUsYUFBYSxZQUFZLFVBQVUsT0FBTyxLQUFLLFVBQVUsVUFBVSxNQUFNLEtBQUssVUFBVSxZQUFZLFFBQVEsTUFBTSxRQUFRLE1BQU0sVUFBVSxhQUFhLFdBQVcsTUFBTSxLQUFLLFdBQVcsYUFBYSxXQUFXLGFBQWEsYUFBYSxZQUFZLFVBQVUsTUFBTSxLQUFLLFVBQVUsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLGFBQWEsV0FBVyxhQUFhLGFBQWEsWUFBWSxXQUFXLE1BQU0sT0FBTyxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxRQUFRLE1BQU0sUUFBUSxNQUFNLFVBQVUsWUFBWSxjQUFjLFlBQVksYUFBYSxXQUFXLGFBQWEsV0FBVyxRQUFRLGFBQWEsTUFBTSxhQUFhLGNBQWMsV0FBVyxVQUFVLE9BQU8sYUFBYSxNQUFNLFdBQVcsVUFBVSxVQUFVLE9BQU8sYUFBYSxNQUFNLFlBQVksWUFBWSxXQUFXLGFBQWEsY0FBYyxhQUFhLFFBQVEsYUFBYSxNQUFNLFdBQVcsYUFBYSxXQUFXLFdBQVcsVUFBVSxXQUFXLGFBQWEsY0FBYyxhQUFhLFFBQVEsYUFBYSxNQUFNLFlBQVksUUFBUSxhQUFhLE1BQU0sWUFBWSxRQUFRLE1BQU0sUUFBUSxNQUFNLFVBQVUsYUFBYSxZQUFZLFlBQVksUUFBUSxNQUFNLFFBQVEsTUFBTSxXQUFXLGFBQWEsY0FBYyxhQUFhLGNBQWMsYUFBYSxRQUFRLFdBQVcsS0FBSyxhQUFhLGNBQWMsV0FBVyxhQUFhLFdBQVcsUUFBUSxhQUFhLE1BQU0sVUFBVSxZQUFZLGFBQWEsUUFBUSxNQUFNLFFBQVEsTUFBTSxZQUFZLE9BQU8sS0FBSyxVQUFVLGFBQWEsV0FBVyxPQUFPLEtBQUssV0FBVyxXQUFXLFVBQVUsUUFBUSxNQUFNLFFBQVEsTUFBTSxXQUFXLFVBQVUsWUFBWSxhQUFhLGNBQWMsY0FBYyxXQUFXLGFBQWEsV0FBVyxPQUFPLEtBQUssYUFBYSxXQUFXLFFBQVEsTUFBTSxRQUFRLE1BQU0sWUFBWSxPQUFPLEtBQUssYUFBYSxXQUFXLGFBQWEsV0FBVyxRQUFRLE1BQU0sUUFBUSxNQUFNLFdBQVcsYUFBYSxXQUFXLE9BQU8sTUFBTSxRQUFRLE1BQU0sYUFBYSxXQUFXLFlBQVksYUFBYSxjQUFjLFlBQVksYUFBYSxhQUFhLGNBQWMsY0FBYyxjQUFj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Qjs7QUFFckIsMEJBQTBCLDhEQUFpQjtBQUMzQztBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL3NyYy9zdHlsZS5jc3MiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzIiwid2VicGFjazovL3dlYXRoZXJhcHAvLi9zcmMvc3R5bGUuY3NzPzcxNjMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qcyIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qcyIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzIiwid2VicGFjazovL3dlYXRoZXJhcHAvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzIiwid2VicGFjazovL3dlYXRoZXJhcHAvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qcyIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwLy4vc3JjL2FwcENvbnRyb2xsZXIuanMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL3NyYy9kYXkuanMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC8uL3NyYy9kaXNwbGF5Q29udHJvbGxlci5qcyIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3dlYXRoZXJhcHAvd2VicGFjay9ydW50aW1lL2NvbXBhdCBnZXQgZGVmYXVsdCBleHBvcnQiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3dlYXRoZXJhcHAvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwL3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vd2VhdGhlcmFwcC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwL3dlYnBhY2svcnVudGltZS9ub25jZSIsIndlYnBhY2s6Ly93ZWF0aGVyYXBwLy4vc3JjL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEltcG9ydHNcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fIGZyb20gXCIuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qc1wiO1xudmFyIF9fX0NTU19MT0FERVJfRVhQT1JUX19fID0gX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fKF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18pO1xuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBcIkBpbXBvcnQgdXJsKGh0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9Um9ib3RvOndnaHRANDAwOzUwMDs3MDAmZGlzcGxheT1zd2FwKTtcIl0pO1xuLy8gTW9kdWxlXG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5wdXNoKFttb2R1bGUuaWQsIGAvKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIFJFU0VUICYgR0xPQkFMIFNUWUxFU1xuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbiosXG4qOjpiZWZvcmUsXG4qOjphZnRlciB7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG59XG5cbio6bm90KGRpYWxvZykge1xuICBtYXJnaW46IDA7XG59XG5cbmh0bWwge1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbmJvZHkge1xuICBtaW4taGVpZ2h0OiAxMDB2aDtcblxuICBmb250LWZhbWlseTogJ1JvYm90bycsIHNhbnMtc2VyaWY7XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG5cbiAgYmFja2dyb3VuZC1jb2xvcjogI2YxZjdmYjtcbiAgY29sb3I6ICMxNzJiM2E7XG5cbiAgLXdlYmtpdC1mb250LXNtb290aGluZzogYW50aWFsaWFzZWQ7XG59XG5cbmltZyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cbmJ1dHRvbixcbmlucHV0IHtcbiAgZm9udDogaW5oZXJpdDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIFNDUk9MTEJBUlxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbjo6LXdlYmtpdC1zY3JvbGxiYXIge1xuICB3aWR0aDogMTBweDtcbn1cblxuOjotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XG4gIGJhY2tncm91bmQ6ICNlNWVlZjQ7XG59XG5cbjo6LXdlYmtpdC1zY3JvbGxiYXItdGh1bWIge1xuICBiYWNrZ3JvdW5kOiAjN2FhOWMyO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xufVxuXG46Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iOmhvdmVyIHtcbiAgYmFja2dyb3VuZDogIzVmOTFhYztcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIEhFQURFUlxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbmhlYWRlciB7XG4gIHBvc2l0aW9uOiBzdGlja3k7XG4gIHRvcDogMDtcbiAgei1pbmRleDogMTAwMDtcblxuICBoZWlnaHQ6IDcycHg7XG5cbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuXG4gIHBhZGRpbmc6IDAgMzJweDtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTYzYjUwO1xuXG4gIGJveC1zaGFkb3c6IDAgMnB4IDEwcHggcmdiYSgwLCAwLCAwLCAwLjEyKTtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIExPR09cbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG4ubG9nbyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cbiAgZ2FwOiAxMnB4O1xuXG4gIGNvbG9yOiAjZmZmZmZmO1xufVxuXG4ubG9nbyBpbWcge1xuICB3aWR0aDogNDJweDtcbiAgaGVpZ2h0OiA0MnB4O1xufVxuXG4ubG9nbyBoMSB7XG4gIGZvbnQtc2l6ZTogMjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIFNFQVJDSCBGT1JNXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cblxuI3NlYXJjaC1mb3JtIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcblxuICBnYXA6IDEwcHg7XG59XG5cbiNjaXR5LWlucHV0IHtcbiAgd2lkdGg6IDI2MHB4O1xuXG4gIHBhZGRpbmc6IDEwcHggMTRweDtcblxuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDdweDtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICBjb2xvcjogIzE3MmIzYTtcblxuICBvdXRsaW5lOiBub25lO1xufVxuXG4jY2l0eS1pbnB1dDo6cGxhY2Vob2xkZXIge1xuICBjb2xvcjogIzdhOGQ5OTtcbn1cblxuI2NpdHktaW5wdXQ6Zm9jdXMge1xuICBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgxMTIsIDE5MCwgMjE3LCAwLjM1KTtcbn1cblxuI3NlYXJjaC1mb3JtIGJ1dHRvbiB7XG4gIHBhZGRpbmc6IDEwcHggMThweDtcblxuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDdweDtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNjJjM2RmO1xuICBjb2xvcjogI2ZmZmZmZjtcblxuICBjdXJzb3I6IHBvaW50ZXI7XG5cbiAgdHJhbnNpdGlvbjpcbiAgICBiYWNrZ3JvdW5kLWNvbG9yIDAuMnMgZWFzZSxcbiAgICB0cmFuc2Zvcm0gMC4ycyBlYXNlO1xufVxuXG4jc2VhcmNoLWZvcm0gYnV0dG9uOmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzRlYjFjZTtcbn1cblxuI3NlYXJjaC1mb3JtIGJ1dHRvbjphY3RpdmUge1xuICB0cmFuc2Zvcm06IHNjYWxlKDAuOTcpO1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgVEVNUEVSQVRVUkUgVU5JVCBUT0dHTEVcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG4udGVtcGVyYXR1cmUtdG9nZ2xlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcblxuICBnYXA6IDhweDtcblxuICBtYXJnaW46IDE1cHggMzBweCAwIDA7XG5cbiAgZm9udC1zaXplOiAxNHB4O1xuICBmb250LXdlaWdodDogNjAwO1xuXG4gIGNvbG9yOiAjMTYzYjUwO1xufVxuXG5cbi8qIFRvZ2dsZSBzd2l0Y2ggY29udGFpbmVyICovXG5cbi5zd2l0Y2gge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG5cbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuXG4gIHdpZHRoOiA0NnB4O1xuICBoZWlnaHQ6IDI0cHg7XG59XG5cblxuLyogSGlkZSB0aGUgZGVmYXVsdCBjaGVja2JveCAqL1xuXG4uc3dpdGNoIGlucHV0IHtcbiAgb3BhY2l0eTogMDtcblxuICB3aWR0aDogMDtcbiAgaGVpZ2h0OiAwO1xufVxuXG5cbi8qIFRvZ2dsZSBiYWNrZ3JvdW5kICovXG5cbi5zbGlkZXIge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGluc2V0OiAwO1xuXG4gIGN1cnNvcjogcG9pbnRlcjtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjYjhjOGQxO1xuXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XG5cbiAgdHJhbnNpdGlvbjogMC4zcztcbn1cblxuXG4vKiBUb2dnbGUga25vYiAqL1xuXG4uc2xpZGVyOjpiZWZvcmUge1xuICBjb250ZW50OiAnJztcblxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgd2lkdGg6IDE4cHg7XG4gIGhlaWdodDogMThweDtcblxuICB0b3A6IDNweDtcbiAgbGVmdDogM3B4O1xuXG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG5cbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuXG4gIHRyYW5zaXRpb246IDAuM3M7XG59XG5cblxuLyogVG9nZ2xlIGJhY2tncm91bmQgd2hlbiBjaGVja2VkICovXG5cbi5zd2l0Y2ggaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTYzYjUwO1xufVxuXG5cbi8qIE1vdmUga25vYiB3aGVuIGNoZWNrZWQgKi9cblxuLnN3aXRjaCBpbnB1dDpjaGVja2VkICsgLnNsaWRlcjo6YmVmb3JlIHtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDIycHgpO1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgTUFJTiBDT05URU5UXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cblxubWFpbiB7XG4gIHdpZHRoOiA5MDBweDtcbiAgbWF4LXdpZHRoOiBjYWxjKDEwMCUgLSA0MHB4KTtcblxuICBtYXJnaW46IDAgYXV0bztcblxuICBwYWRkaW5nOiA1NXB4IDAgNzBweDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIFRPREFZJ1MgV0VBVEhFUlxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbiN3ZWF0aGVyLWNvbnRhaW5lciB7XG4gIHdpZHRoOiAxMDAlO1xuXG4gIHBhZGRpbmc6IDM1cHggNDBweDtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMGViZjE7XG4gIGJvcmRlci1yYWRpdXM6IDE0cHg7XG5cbiAgYm94LXNoYWRvdzogMCA4cHggMjVweCByZ2JhKDM4LCA3NSwgOTQsIDAuMDgpO1xufVxuXG5cbi8qIENpdHkgbmFtZSAqL1xuXG4jY2l0eS1uYW1lIHtcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcblxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG5cbiAgZm9udC1zaXplOiAzMnB4O1xuICBmb250LXdlaWdodDogNzAwO1xuXG4gIGNvbG9yOiAjMTYzYjUwO1xufVxuXG5cbi8qIFdlYXRoZXIgaW5mb3JtYXRpb24gY29udGFpbmVyICovXG5cbi53ZWF0aGVyLWluZm8ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgQ1VSUkVOVCBURU1QRVJBVFVSRVxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbi50ZW1wZXJhdHVyZSB7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuI3RlbXBlcmF0dXJlIHtcbiAgZm9udC1zaXplOiA1MnB4O1xuICBmb250LXdlaWdodDogNzAwO1xuXG4gIGNvbG9yOiAjMTYzYjUwO1xufVxuXG4jY29uZGl0aW9uIHtcbiAgbWFyZ2luLXRvcDogMnB4O1xuXG4gIGZvbnQtc2l6ZTogMTlweDtcblxuICBjb2xvcjogIzU4NzA4MDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIFdFQVRIRVIgREVUQUlMU1xuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbi5kZXRhaWxzIHtcbiAgd2lkdGg6IDEwMCU7XG5cbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cbiAgbWFyZ2luLXRvcDogMzBweDtcblxuICBmb250LXNpemU6IDE2cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG5cbiAgY29sb3I6ICM0MzVkNmI7XG59XG5cbi5kZXRhaWxzIHNwYW4ge1xuICBmb250LXdlaWdodDogNTAwO1xuXG4gIGNvbG9yOiAjMTYzYjUwO1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgRk9SRUNBU1QgU0VDVElPTlxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbiNmb3JlY2FzdCB7XG4gIG1hcmdpbi10b3A6IDQycHg7XG59XG5cbiNmb3JlY2FzdCA+IGgyIHtcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcblxuICBmb250LXNpemU6IDI0cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG5cbiAgY29sb3I6ICMxNjNiNTA7XG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICBGT1JFQ0FTVCBHUklEXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cblxuI2ZvcmVjYXN0LWdyaWQge1xuICBkaXNwbGF5OiBncmlkO1xuXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDMsIDFmcik7XG5cbiAgZ2FwOiAxOHB4O1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgRk9SRUNBU1QgQ0FSRFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbi5mb3JlY2FzdC1jYXJkIHtcbiAgbWluLWhlaWdodDogMTY1cHg7XG5cbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5cbiAgcGFkZGluZzogMjBweDtcblxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMGViZjE7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG5cbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuXG4gIGJveC1zaGFkb3c6IDAgNnB4IDE4cHggcmdiYSgzOCwgNzUsIDk0LCAwLjA2KTtcblxuICB0cmFuc2l0aW9uOlxuICAgIHRyYW5zZm9ybSAwLjJzIGVhc2UsXG4gICAgYm94LXNoYWRvdyAwLjJzIGVhc2U7XG59XG5cbi5mb3JlY2FzdC1jYXJkOmhvdmVyIHtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpO1xuXG4gIGJveC1zaGFkb3c6IDAgMTBweCAyNXB4IHJnYmEoMzgsIDc1LCA5NCwgMC4xMSk7XG59XG5cblxuLyogRm9yZWNhc3QgZGF5ICovXG5cbi5mb3JlY2FzdC1jYXJkIGgzIHtcbiAgbWFyZ2luLWJvdHRvbTogOHB4O1xuXG4gIGZvbnQtc2l6ZTogMThweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcblxuICBjb2xvcjogIzE2M2I1MDtcbn1cblxuXG4vKiBGb3JlY2FzdCBjb25kaXRpb24gKi9cblxuLmZvcmVjYXN0LWNvbmRpdGlvbiB7XG4gIG1hcmdpbi1ib3R0b206IDhweDtcblxuICBmb250LXNpemU6IDE1cHg7XG5cbiAgY29sb3I6ICM2NDdjODk7XG59XG5cblxuLyogRm9yZWNhc3QgdGVtcGVyYXR1cmUgKi9cblxuLmZvcmVjYXN0LXRlbXBlcmF0dXJlIHtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBmb250LXdlaWdodDogNzAwO1xuXG4gIGNvbG9yOiAjMTYzYjUwO1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgRVJST1IgTU9EQUxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG4jZXJyb3ItbW9kYWwge1xuICB3aWR0aDogNDAwcHg7XG5cbiAgcGFkZGluZzogMDtcblxuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG5cbiAgYm94LXNoYWRvdzogMCAxMHB4IDMwcHggcmdiYSgwLCAwLCAwLCAwLjI1KTtcbn1cblxuXG4vKiBEYXJrIG92ZXJsYXkgYmVoaW5kIHRoZSBtb2RhbCAqL1xuXG4jZXJyb3ItbW9kYWw6OmJhY2tkcm9wIHtcbiAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjUpO1xufVxuXG5cbi8qIE1vZGFsIGNvbnRlbnQgKi9cblxuLmVycm9yLW1vZGFsLWNvbnRlbnQge1xuICBwYWRkaW5nOiAzMHB4O1xuXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuXG4vKiBNb2RhbCBoZWFkaW5nICovXG5cbi5lcnJvci1tb2RhbC1jb250ZW50IGgyIHtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcblxuICBmb250LXNpemU6IDI0cHg7XG59XG5cblxuLyogTW9kYWwgbWVzc2FnZSAqL1xuXG4uZXJyb3ItbW9kYWwtY29udGVudCBwIHtcbiAgbWFyZ2luLWJvdHRvbTogMjVweDtcblxuICBmb250LXNpemU6IDE2cHg7XG59XG5cblxuLyogTW9kYWwgY2xvc2UgYnV0dG9uICovXG5cbiNlcnJvci1tb2RhbCBidXR0b24ge1xuICBwYWRkaW5nOiAxMHB4IDI0cHg7XG5cbiAgYm9yZGVyOiBub25lO1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG5cbiAgYmFja2dyb3VuZC1jb2xvcjogIzE2M2I1MDtcbiAgY29sb3I6ICNmZmZmZmY7XG5cbiAgY3Vyc29yOiBwb2ludGVyO1xuXG4gIGZvbnQtc2l6ZTogMTVweDtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcblxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMnMgZWFzZTtcbn1cblxuI2Vycm9yLW1vZGFsIGJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyNDU2NmY7XG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICBMT0FESU5HIE9WRVJMQVlcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG4ubG9hZGVyLW92ZXJsYXkge1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIGluc2V0OiAwO1xuXG4gIHotaW5kZXg6IDIwMDA7XG5cbiAgZGlzcGxheTogbm9uZTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5cbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjgpO1xufVxuXG5cbi8qIFNob3cgdGhlIGxvYWRlciAqL1xuXG4ubG9hZGVyLW92ZXJsYXkuYWN0aXZlIHtcbiAgZGlzcGxheTogZmxleDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgIExPQURJTkcgU1BJTk5FUlxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbi5sb2FkZXIge1xuICB3aWR0aDogNDVweDtcbiAgaGVpZ2h0OiA0NXB4O1xuXG4gIGJvcmRlcjogNXB4IHNvbGlkICNkOWQ5ZDk7XG4gIGJvcmRlci10b3AtY29sb3I6ICMxNjNiNTA7XG5cbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuXG4gIGFuaW1hdGlvbjogc3BpbiAwLjhzIGxpbmVhciBpbmZpbml0ZTtcbn1cblxuXG4vKiBMb2FkaW5nIG1lc3NhZ2UgKi9cblxuLmxvYWRlci1vdmVybGF5IHAge1xuICBtYXJnaW4tdG9wOiAxNXB4O1xuXG4gIGZvbnQtc2l6ZTogMTZweDtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcblxuICBjb2xvcjogIzE2M2I1MDtcbn1cblxuXG4vKiBTcGlubmVyIGFuaW1hdGlvbiAqL1xuXG5Aa2V5ZnJhbWVzIHNwaW4ge1xuICB0byB7XG4gICAgdHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTtcbiAgfVxufWAsIFwiXCIse1widmVyc2lvblwiOjMsXCJzb3VyY2VzXCI6W1wid2VicGFjazovLy4vc3JjL3N0eWxlLmNzc1wiXSxcIm5hbWVzXCI6W10sXCJtYXBwaW5nc1wiOlwiQUFFQTs7OERBRThEOztBQUU5RDs7O0VBR0Usc0JBQXNCO0FBQ3hCOztBQUVBO0VBQ0UsU0FBUztBQUNYOztBQUVBO0VBQ0UsWUFBWTtBQUNkOztBQUVBO0VBQ0UsaUJBQWlCOztFQUVqQixpQ0FBaUM7RUFDakMsZ0JBQWdCOztFQUVoQix5QkFBeUI7RUFDekIsY0FBYzs7RUFFZCxtQ0FBbUM7QUFDckM7O0FBRUE7RUFDRSxjQUFjO0VBQ2QsZUFBZTtBQUNqQjs7QUFFQTs7RUFFRSxhQUFhO0FBQ2Y7OztBQUdBOzs4REFFOEQ7O0FBRTlEO0VBQ0UsV0FBVztBQUNiOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQjs7O0FBR0E7OzhEQUU4RDs7QUFFOUQ7RUFDRSxnQkFBZ0I7RUFDaEIsTUFBTTtFQUNOLGFBQWE7O0VBRWIsWUFBWTs7RUFFWixhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLDhCQUE4Qjs7RUFFOUIsZUFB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RWhCLHNDQUFzQztBQUN4Qzs7QUFFQTtFQUNFLHlCQUF5QjtBQUMzQjs7O0FBR0E7OzhEQUU4RDs7QUFFOUQ7RUFDRSxlQUFlO0VBQ2YsUUFBUTs7RUFFUixhQUFhOztFQUViLGFBQWE7RUFDYixzQkFBc0I7RUFDdEIsbUJBQW1CO0VBQ25CLHVCQUF1Qjs7RUFFdkIsb0NBQW9DO0FBQ3RDOzs7QUFHQSxvQkFBb0I7O0FBRXBCO0VBQ0UsYUFBYTtBQUNmOzs7QUFHQTs7OERBRThEOztBQUU5RDtFQUNFLFdBQVc7RUFDWCxZQUFZOztFQUVaLHlCQUF5QjtFQUN6Qix5QkFBeUI7O0VBRXpCLGtCQUFrQjs7RUFFbEIsb0NBQW9DO0FBQ3RDOzs7QUFHQSxvQkFBb0I7O0FBRXBCO0VBQ0UsZ0JBQWdCOztFQUVoQixlQUFlO0VBQ2YsZ0JBQWdCOztFQUVoQixjQUFjO0FBQ2hCOzs7QUFHQSxzQkFBc0I7O0FBRXRCO0VBQ0U7SUFDRSx5QkFBeUI7RUFDM0I7QUFDRlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCJAaW1wb3J0IHVybCgnaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Sb2JvdG86d2dodEA0MDA7NTAwOzcwMCZkaXNwbGF5PXN3YXAnKTtcXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gICBSRVNFVCAmIEdMT0JBTCBTVFlMRVNcXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cXG5cXG4qLFxcbio6OmJlZm9yZSxcXG4qOjphZnRlciB7XFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcbn1cXG5cXG4qOm5vdChkaWFsb2cpIHtcXG4gIG1hcmdpbjogMDtcXG59XFxuXFxuaHRtbCB7XFxuICBoZWlnaHQ6IDEwMCU7XFxufVxcblxcbmJvZHkge1xcbiAgbWluLWhlaWdodDogMTAwdmg7XFxuXFxuICBmb250LWZhbWlseTogJ1JvYm90bycsIHNhbnMtc2VyaWY7XFxuICBsaW5lLWhlaWdodDogMS41O1xcblxcbiAgYmFja2dyb3VuZC1jb2xvcjogI2YxZjdmYjtcXG4gIGNvbG9yOiAjMTcyYjNhO1xcblxcbiAgLXdlYmtpdC1mb250LXNtb290aGluZzogYW50aWFsaWFzZWQ7XFxufVxcblxcbmltZyB7XFxuICBkaXNwbGF5OiBibG9jaztcXG4gIG1heC13aWR0aDogMTAwJTtcXG59XFxuXFxuYnV0dG9uLFxcbmlucHV0IHtcXG4gIGZvbnQ6IGluaGVyaXQ7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIFNDUk9MTEJBUlxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbjo6LXdlYmtpdC1zY3JvbGxiYXIge1xcbiAgd2lkdGg6IDEwcHg7XFxufVxcblxcbjo6LXdlYmtpdC1zY3JvbGxiYXItdHJhY2sge1xcbiAgYmFja2dyb3VuZDogI2U1ZWVmNDtcXG59XFxuXFxuOjotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XFxuICBiYWNrZ3JvdW5kOiAjN2FhOWMyO1xcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcXG59XFxuXFxuOjotd2Via2l0LXNjcm9sbGJhci10aHVtYjpob3ZlciB7XFxuICBiYWNrZ3JvdW5kOiAjNWY5MWFjO1xcbn1cXG5cXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gICBIRUFERVJcXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cXG5cXG5oZWFkZXIge1xcbiAgcG9zaXRpb246IHN0aWNreTtcXG4gIHRvcDogMDtcXG4gIHotaW5kZXg6IDEwMDA7XFxuXFxuICBoZWlnaHQ6IDcycHg7XFxuXFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcXG5cXG4gIHBhZGRpbmc6IDAgMzJweDtcXG5cXG4gIGJhY2tncm91bmQtY29sb3I6ICMxNjNiNTA7XFxuXFxuICBib3gtc2hhZG93OiAwIDJweCAxMHB4IHJnYmEoMCwgMCwgMCwgMC4xMik7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIExPR09cXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cXG5cXG4ubG9nbyB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG5cXG4gIGdhcDogMTJweDtcXG5cXG4gIGNvbG9yOiAjZmZmZmZmO1xcbn1cXG5cXG4ubG9nbyBpbWcge1xcbiAgd2lkdGg6IDQycHg7XFxuICBoZWlnaHQ6IDQycHg7XFxufVxcblxcbi5sb2dvIGgxIHtcXG4gIGZvbnQtc2l6ZTogMjVweDtcXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIFNFQVJDSCBGT1JNXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuI3NlYXJjaC1mb3JtIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcblxcbiAgZ2FwOiAxMHB4O1xcbn1cXG5cXG4jY2l0eS1pbnB1dCB7XFxuICB3aWR0aDogMjYwcHg7XFxuXFxuICBwYWRkaW5nOiAxMHB4IDE0cHg7XFxuXFxuICBib3JkZXI6IG5vbmU7XFxuICBib3JkZXItcmFkaXVzOiA3cHg7XFxuXFxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xcbiAgY29sb3I6ICMxNzJiM2E7XFxuXFxuICBvdXRsaW5lOiBub25lO1xcbn1cXG5cXG4jY2l0eS1pbnB1dDo6cGxhY2Vob2xkZXIge1xcbiAgY29sb3I6ICM3YThkOTk7XFxufVxcblxcbiNjaXR5LWlucHV0OmZvY3VzIHtcXG4gIGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDExMiwgMTkwLCAyMTcsIDAuMzUpO1xcbn1cXG5cXG4jc2VhcmNoLWZvcm0gYnV0dG9uIHtcXG4gIHBhZGRpbmc6IDEwcHggMThweDtcXG5cXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXG5cXG4gIGJhY2tncm91bmQtY29sb3I6ICM2MmMzZGY7XFxuICBjb2xvcjogI2ZmZmZmZjtcXG5cXG4gIGN1cnNvcjogcG9pbnRlcjtcXG5cXG4gIHRyYW5zaXRpb246XFxuICAgIGJhY2tncm91bmQtY29sb3IgMC4ycyBlYXNlLFxcbiAgICB0cmFuc2Zvcm0gMC4ycyBlYXNlO1xcbn1cXG5cXG4jc2VhcmNoLWZvcm0gYnV0dG9uOmhvdmVyIHtcXG4gIGJhY2tncm91bmQtY29sb3I6ICM0ZWIxY2U7XFxufVxcblxcbiNzZWFyY2gtZm9ybSBidXR0b246YWN0aXZlIHtcXG4gIHRyYW5zZm9ybTogc2NhbGUoMC45Nyk7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIFRFTVBFUkFUVVJFIFVOSVQgVE9HR0xFXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuLnRlbXBlcmF0dXJlLXRvZ2dsZSB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XFxuXFxuICBnYXA6IDhweDtcXG5cXG4gIG1hcmdpbjogMTVweCAzMHB4IDAgMDtcXG5cXG4gIGZvbnQtc2l6ZTogMTRweDtcXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XFxuXFxuICBjb2xvcjogIzE2M2I1MDtcXG59XFxuXFxuXFxuLyogVG9nZ2xlIHN3aXRjaCBjb250YWluZXIgKi9cXG5cXG4uc3dpdGNoIHtcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXG5cXG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcXG5cXG4gIHdpZHRoOiA0NnB4O1xcbiAgaGVpZ2h0OiAyNHB4O1xcbn1cXG5cXG5cXG4vKiBIaWRlIHRoZSBkZWZhdWx0IGNoZWNrYm94ICovXFxuXFxuLnN3aXRjaCBpbnB1dCB7XFxuICBvcGFjaXR5OiAwO1xcblxcbiAgd2lkdGg6IDA7XFxuICBoZWlnaHQ6IDA7XFxufVxcblxcblxcbi8qIFRvZ2dsZSBiYWNrZ3JvdW5kICovXFxuXFxuLnNsaWRlciB7XFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxuICBpbnNldDogMDtcXG5cXG4gIGN1cnNvcjogcG9pbnRlcjtcXG5cXG4gIGJhY2tncm91bmQtY29sb3I6ICNiOGM4ZDE7XFxuXFxuICBib3JkZXItcmFkaXVzOiAyNHB4O1xcblxcbiAgdHJhbnNpdGlvbjogMC4zcztcXG59XFxuXFxuXFxuLyogVG9nZ2xlIGtub2IgKi9cXG5cXG4uc2xpZGVyOjpiZWZvcmUge1xcbiAgY29udGVudDogJyc7XFxuXFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxuXFxuICB3aWR0aDogMThweDtcXG4gIGhlaWdodDogMThweDtcXG5cXG4gIHRvcDogM3B4O1xcbiAgbGVmdDogM3B4O1xcblxcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcXG5cXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcXG5cXG4gIHRyYW5zaXRpb246IDAuM3M7XFxufVxcblxcblxcbi8qIFRvZ2dsZSBiYWNrZ3JvdW5kIHdoZW4gY2hlY2tlZCAqL1xcblxcbi5zd2l0Y2ggaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXIge1xcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE2M2I1MDtcXG59XFxuXFxuXFxuLyogTW92ZSBrbm9iIHdoZW4gY2hlY2tlZCAqL1xcblxcbi5zd2l0Y2ggaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXI6OmJlZm9yZSB7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMjJweCk7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIE1BSU4gQ09OVEVOVFxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbm1haW4ge1xcbiAgd2lkdGg6IDkwMHB4O1xcbiAgbWF4LXdpZHRoOiBjYWxjKDEwMCUgLSA0MHB4KTtcXG5cXG4gIG1hcmdpbjogMCBhdXRvO1xcblxcbiAgcGFkZGluZzogNTVweCAwIDcwcHg7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIFRPREFZJ1MgV0VBVEhFUlxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbiN3ZWF0aGVyLWNvbnRhaW5lciB7XFxuICB3aWR0aDogMTAwJTtcXG5cXG4gIHBhZGRpbmc6IDM1cHggNDBweDtcXG5cXG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XFxuXFxuICBib3JkZXI6IDFweCBzb2xpZCAjZTBlYmYxO1xcbiAgYm9yZGVyLXJhZGl1czogMTRweDtcXG5cXG4gIGJveC1zaGFkb3c6IDAgOHB4IDI1cHggcmdiYSgzOCwgNzUsIDk0LCAwLjA4KTtcXG59XFxuXFxuXFxuLyogQ2l0eSBuYW1lICovXFxuXFxuI2NpdHktbmFtZSB7XFxuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xcblxcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcblxcbiAgZm9udC1zaXplOiAzMnB4O1xcbiAgZm9udC13ZWlnaHQ6IDcwMDtcXG5cXG4gIGNvbG9yOiAjMTYzYjUwO1xcbn1cXG5cXG5cXG4vKiBXZWF0aGVyIGluZm9ybWF0aW9uIGNvbnRhaW5lciAqL1xcblxcbi53ZWF0aGVyLWluZm8ge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbn1cXG5cXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gICBDVVJSRU5UIFRFTVBFUkFUVVJFXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuLnRlbXBlcmF0dXJlIHtcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG59XFxuXFxuI3RlbXBlcmF0dXJlIHtcXG4gIGZvbnQtc2l6ZTogNTJweDtcXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XFxuXFxuICBjb2xvcjogIzE2M2I1MDtcXG59XFxuXFxuI2NvbmRpdGlvbiB7XFxuICBtYXJnaW4tdG9wOiAycHg7XFxuXFxuICBmb250LXNpemU6IDE5cHg7XFxuXFxuICBjb2xvcjogIzU4NzA4MDtcXG59XFxuXFxuXFxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XFxuICAgV0VBVEhFUiBERVRBSUxTXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuLmRldGFpbHMge1xcbiAgd2lkdGg6IDEwMCU7XFxuXFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG5cXG4gIG1hcmdpbi10b3A6IDMwcHg7XFxuXFxuICBmb250LXNpemU6IDE2cHg7XFxuICBmb250LXdlaWdodDogNTAwO1xcblxcbiAgY29sb3I6ICM0MzVkNmI7XFxufVxcblxcbi5kZXRhaWxzIHNwYW4ge1xcbiAgZm9udC13ZWlnaHQ6IDUwMDtcXG5cXG4gIGNvbG9yOiAjMTYzYjUwO1xcbn1cXG5cXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gICBGT1JFQ0FTVCBTRUNUSU9OXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuI2ZvcmVjYXN0IHtcXG4gIG1hcmdpbi10b3A6IDQycHg7XFxufVxcblxcbiNmb3JlY2FzdCA+IGgyIHtcXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XFxuXFxuICBmb250LXNpemU6IDI0cHg7XFxuICBmb250LXdlaWdodDogNzAwO1xcblxcbiAgY29sb3I6ICMxNjNiNTA7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIEZPUkVDQVNUIEdSSURcXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cXG5cXG4jZm9yZWNhc3QtZ3JpZCB7XFxuICBkaXNwbGF5OiBncmlkO1xcblxcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMywgMWZyKTtcXG5cXG4gIGdhcDogMThweDtcXG59XFxuXFxuXFxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XFxuICAgRk9SRUNBU1QgQ0FSRFxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbi5mb3JlY2FzdC1jYXJkIHtcXG4gIG1pbi1oZWlnaHQ6IDE2NXB4O1xcblxcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxuXFxuICBwYWRkaW5nOiAyMHB4O1xcblxcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcXG5cXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMGViZjE7XFxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xcblxcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcblxcbiAgYm94LXNoYWRvdzogMCA2cHggMThweCByZ2JhKDM4LCA3NSwgOTQsIDAuMDYpO1xcblxcbiAgdHJhbnNpdGlvbjpcXG4gICAgdHJhbnNmb3JtIDAuMnMgZWFzZSxcXG4gICAgYm94LXNoYWRvdyAwLjJzIGVhc2U7XFxufVxcblxcbi5mb3JlY2FzdC1jYXJkOmhvdmVyIHtcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtM3B4KTtcXG5cXG4gIGJveC1zaGFkb3c6IDAgMTBweCAyNXB4IHJnYmEoMzgsIDc1LCA5NCwgMC4xMSk7XFxufVxcblxcblxcbi8qIEZvcmVjYXN0IGRheSAqL1xcblxcbi5mb3JlY2FzdC1jYXJkIGgzIHtcXG4gIG1hcmdpbi1ib3R0b206IDhweDtcXG5cXG4gIGZvbnQtc2l6ZTogMThweDtcXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XFxuXFxuICBjb2xvcjogIzE2M2I1MDtcXG59XFxuXFxuXFxuLyogRm9yZWNhc3QgY29uZGl0aW9uICovXFxuXFxuLmZvcmVjYXN0LWNvbmRpdGlvbiB7XFxuICBtYXJnaW4tYm90dG9tOiA4cHg7XFxuXFxuICBmb250LXNpemU6IDE1cHg7XFxuXFxuICBjb2xvcjogIzY0N2M4OTtcXG59XFxuXFxuXFxuLyogRm9yZWNhc3QgdGVtcGVyYXR1cmUgKi9cXG5cXG4uZm9yZWNhc3QtdGVtcGVyYXR1cmUge1xcbiAgZm9udC1zaXplOiAyOHB4O1xcbiAgZm9udC13ZWlnaHQ6IDcwMDtcXG5cXG4gIGNvbG9yOiAjMTYzYjUwO1xcbn1cXG5cXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gICBFUlJPUiBNT0RBTFxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbiNlcnJvci1tb2RhbCB7XFxuICB3aWR0aDogNDAwcHg7XFxuXFxuICBwYWRkaW5nOiAwO1xcblxcbiAgYm9yZGVyOiBub25lO1xcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcXG5cXG4gIGJveC1zaGFkb3c6IDAgMTBweCAzMHB4IHJnYmEoMCwgMCwgMCwgMC4yNSk7XFxufVxcblxcblxcbi8qIERhcmsgb3ZlcmxheSBiZWhpbmQgdGhlIG1vZGFsICovXFxuXFxuI2Vycm9yLW1vZGFsOjpiYWNrZHJvcCB7XFxuICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuNSk7XFxufVxcblxcblxcbi8qIE1vZGFsIGNvbnRlbnQgKi9cXG5cXG4uZXJyb3ItbW9kYWwtY29udGVudCB7XFxuICBwYWRkaW5nOiAzMHB4O1xcblxcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcbn1cXG5cXG5cXG4vKiBNb2RhbCBoZWFkaW5nICovXFxuXFxuLmVycm9yLW1vZGFsLWNvbnRlbnQgaDIge1xcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcXG5cXG4gIGZvbnQtc2l6ZTogMjRweDtcXG59XFxuXFxuXFxuLyogTW9kYWwgbWVzc2FnZSAqL1xcblxcbi5lcnJvci1tb2RhbC1jb250ZW50IHAge1xcbiAgbWFyZ2luLWJvdHRvbTogMjVweDtcXG5cXG4gIGZvbnQtc2l6ZTogMTZweDtcXG59XFxuXFxuXFxuLyogTW9kYWwgY2xvc2UgYnV0dG9uICovXFxuXFxuI2Vycm9yLW1vZGFsIGJ1dHRvbiB7XFxuICBwYWRkaW5nOiAxMHB4IDI0cHg7XFxuXFxuICBib3JkZXI6IG5vbmU7XFxuICBib3JkZXItcmFkaXVzOiA2cHg7XFxuXFxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTYzYjUwO1xcbiAgY29sb3I6ICNmZmZmZmY7XFxuXFxuICBjdXJzb3I6IHBvaW50ZXI7XFxuXFxuICBmb250LXNpemU6IDE1cHg7XFxuICBmb250LXdlaWdodDogNjAwO1xcblxcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjJzIGVhc2U7XFxufVxcblxcbiNlcnJvci1tb2RhbCBidXR0b246aG92ZXIge1xcbiAgYmFja2dyb3VuZC1jb2xvcjogIzI0NTY2ZjtcXG59XFxuXFxuXFxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XFxuICAgTE9BRElORyBPVkVSTEFZXFxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuLmxvYWRlci1vdmVybGF5IHtcXG4gIHBvc2l0aW9uOiBmaXhlZDtcXG4gIGluc2V0OiAwO1xcblxcbiAgei1pbmRleDogMjAwMDtcXG5cXG4gIGRpc3BsYXk6IG5vbmU7XFxuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcblxcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjgpO1xcbn1cXG5cXG5cXG4vKiBTaG93IHRoZSBsb2FkZXIgKi9cXG5cXG4ubG9hZGVyLW92ZXJsYXkuYWN0aXZlIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxcbiAgIExPQURJTkcgU1BJTk5FUlxcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbi5sb2FkZXIge1xcbiAgd2lkdGg6IDQ1cHg7XFxuICBoZWlnaHQ6IDQ1cHg7XFxuXFxuICBib3JkZXI6IDVweCBzb2xpZCAjZDlkOWQ5O1xcbiAgYm9yZGVyLXRvcC1jb2xvcjogIzE2M2I1MDtcXG5cXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcXG5cXG4gIGFuaW1hdGlvbjogc3BpbiAwLjhzIGxpbmVhciBpbmZpbml0ZTtcXG59XFxuXFxuXFxuLyogTG9hZGluZyBtZXNzYWdlICovXFxuXFxuLmxvYWRlci1vdmVybGF5IHAge1xcbiAgbWFyZ2luLXRvcDogMTVweDtcXG5cXG4gIGZvbnQtc2l6ZTogMTZweDtcXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XFxuXFxuICBjb2xvcjogIzE2M2I1MDtcXG59XFxuXFxuXFxuLyogU3Bpbm5lciBhbmltYXRpb24gKi9cXG5cXG5Aa2V5ZnJhbWVzIHNwaW4ge1xcbiAgdG8ge1xcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpO1xcbiAgfVxcbn1cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qXG4gIE1JVCBMaWNlbnNlIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5vcmcvbGljZW5zZXMvbWl0LWxpY2Vuc2UucGhwXG4gIEF1dGhvciBUb2JpYXMgS29wcGVycyBAc29rcmFcbiovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKSB7XG4gIHZhciBsaXN0ID0gW107XG5cbiAgLy8gcmV0dXJuIHRoZSBsaXN0IG9mIG1vZHVsZXMgYXMgY3NzIHN0cmluZ1xuICBsaXN0LnRvU3RyaW5nID0gZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICB2YXIgY29udGVudCA9IFwiXCI7XG4gICAgICB2YXIgbmVlZExheWVyID0gdHlwZW9mIGl0ZW1bNV0gIT09IFwidW5kZWZpbmVkXCI7XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBjb250ZW50ICs9IGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcoaXRlbSk7XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb250ZW50O1xuICAgIH0pLmpvaW4oXCJcIik7XG4gIH07XG5cbiAgLy8gaW1wb3J0IGEgbGlzdCBvZiBtb2R1bGVzIGludG8gdGhlIGxpc3RcbiAgbGlzdC5pID0gZnVuY3Rpb24gaShtb2R1bGVzLCBtZWRpYSwgZGVkdXBlLCBzdXBwb3J0cywgbGF5ZXIpIHtcbiAgICBpZiAodHlwZW9mIG1vZHVsZXMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIG1vZHVsZXMgPSBbW251bGwsIG1vZHVsZXMsIHVuZGVmaW5lZF1dO1xuICAgIH1cbiAgICB2YXIgYWxyZWFkeUltcG9ydGVkTW9kdWxlcyA9IHt9O1xuICAgIGlmIChkZWR1cGUpIHtcbiAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgdGhpcy5sZW5ndGg7IGsrKykge1xuICAgICAgICB2YXIgaWQgPSB0aGlzW2tdWzBdO1xuICAgICAgICBpZiAoaWQgIT0gbnVsbCkge1xuICAgICAgICAgIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaWRdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKHZhciBfayA9IDA7IF9rIDwgbW9kdWxlcy5sZW5ndGg7IF9rKyspIHtcbiAgICAgIHZhciBpdGVtID0gW10uY29uY2F0KG1vZHVsZXNbX2tdKTtcbiAgICAgIGlmIChkZWR1cGUgJiYgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpdGVtWzBdXSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgbGF5ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtWzVdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAobWVkaWEpIHtcbiAgICAgICAgaWYgKCFpdGVtWzJdKSB7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN1cHBvcnRzKSB7XG4gICAgICAgIGlmICghaXRlbVs0XSkge1xuICAgICAgICAgIGl0ZW1bNF0gPSBcIlwiLmNvbmNhdChzdXBwb3J0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzRdID0gc3VwcG9ydHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGxpc3QucHVzaChpdGVtKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiBsaXN0O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlbSkge1xuICB2YXIgY29udGVudCA9IGl0ZW1bMV07XG4gIHZhciBjc3NNYXBwaW5nID0gaXRlbVszXTtcbiAgaWYgKCFjc3NNYXBwaW5nKSB7XG4gICAgcmV0dXJuIGNvbnRlbnQ7XG4gIH1cbiAgaWYgKHR5cGVvZiBidG9hID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB2YXIgYmFzZTY0ID0gYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoY3NzTWFwcGluZykpKSk7XG4gICAgdmFyIGRhdGEgPSBcInNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2NoYXJzZXQ9dXRmLTg7YmFzZTY0LFwiLmNvbmNhdChiYXNlNjQpO1xuICAgIHZhciBzb3VyY2VNYXBwaW5nID0gXCIvKiMgXCIuY29uY2F0KGRhdGEsIFwiICovXCIpO1xuICAgIHJldHVybiBbY29udGVudF0uY29uY2F0KFtzb3VyY2VNYXBwaW5nXSkuam9pbihcIlxcblwiKTtcbiAgfVxuICByZXR1cm4gW2NvbnRlbnRdLmpvaW4oXCJcXG5cIik7XG59OyIsIlxuICAgICAgaW1wb3J0IEFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qc1wiO1xuICAgICAgaW1wb3J0IGRvbUFQSSBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0Rm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzXCI7XG4gICAgICBpbXBvcnQgc2V0QXR0cmlidXRlcyBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydFN0eWxlRWxlbWVudCBmcm9tIFwiIS4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qc1wiO1xuICAgICAgaW1wb3J0IHN0eWxlVGFnVHJhbnNmb3JtRm4gZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qc1wiO1xuICAgICAgaW1wb3J0IGNvbnRlbnQsICogYXMgbmFtZWRFeHBvcnQgZnJvbSBcIiEhLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9zdHlsZS5jc3NcIjtcbiAgICAgIFxuICAgICAgXG5cbnZhciBvcHRpb25zID0ge307XG5cbm9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0gPSBzdHlsZVRhZ1RyYW5zZm9ybUZuO1xub3B0aW9ucy5zZXRBdHRyaWJ1dGVzID0gc2V0QXR0cmlidXRlcztcbm9wdGlvbnMuaW5zZXJ0ID0gaW5zZXJ0Rm4uYmluZChudWxsLCBcImhlYWRcIik7XG5vcHRpb25zLmRvbUFQSSA9IGRvbUFQSTtcbm9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50ID0gaW5zZXJ0U3R5bGVFbGVtZW50O1xuXG52YXIgdXBkYXRlID0gQVBJKGNvbnRlbnQsIG9wdGlvbnMpO1xuXG5cblxuZXhwb3J0ICogZnJvbSBcIiEhLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9zdHlsZS5jc3NcIjtcbiAgICAgICBleHBvcnQgZGVmYXVsdCBjb250ZW50ICYmIGNvbnRlbnQubG9jYWxzID8gY29udGVudC5sb2NhbHMgOiB1bmRlZmluZWQ7XG4iLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIHN0eWxlc0luRE9NID0gW107XG5mdW5jdGlvbiBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKSB7XG4gIHZhciByZXN1bHQgPSAtMTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHlsZXNJbkRPTS5sZW5ndGg7IGkrKykge1xuICAgIGlmIChzdHlsZXNJbkRPTVtpXS5pZGVudGlmaWVyID09PSBpZGVudGlmaWVyKSB7XG4gICAgICByZXN1bHQgPSBpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucykge1xuICB2YXIgaWRDb3VudE1hcCA9IHt9O1xuICB2YXIgaWRlbnRpZmllcnMgPSBbXTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGl0ZW0gPSBsaXN0W2ldO1xuICAgIHZhciBpZCA9IG9wdGlvbnMuYmFzZSA/IGl0ZW1bMF0gKyBvcHRpb25zLmJhc2UgOiBpdGVtWzBdO1xuICAgIHZhciBjb3VudCA9IGlkQ291bnRNYXBbaWRdIHx8IDA7XG4gICAgdmFyIGlkZW50aWZpZXIgPSBcIlwiLmNvbmNhdChpZCwgXCIgXCIpLmNvbmNhdChjb3VudCk7XG4gICAgaWRDb3VudE1hcFtpZF0gPSBjb3VudCArIDE7XG4gICAgdmFyIGluZGV4QnlJZGVudGlmaWVyID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgdmFyIG9iaiA9IHtcbiAgICAgIGNzczogaXRlbVsxXSxcbiAgICAgIG1lZGlhOiBpdGVtWzJdLFxuICAgICAgc291cmNlTWFwOiBpdGVtWzNdLFxuICAgICAgc3VwcG9ydHM6IGl0ZW1bNF0sXG4gICAgICBsYXllcjogaXRlbVs1XVxuICAgIH07XG4gICAgaWYgKGluZGV4QnlJZGVudGlmaWVyICE9PSAtMSkge1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnJlZmVyZW5jZXMrKztcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS51cGRhdGVyKG9iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZhciB1cGRhdGVyID0gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucyk7XG4gICAgICBvcHRpb25zLmJ5SW5kZXggPSBpO1xuICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKGksIDAsIHtcbiAgICAgICAgaWRlbnRpZmllcjogaWRlbnRpZmllcixcbiAgICAgICAgdXBkYXRlcjogdXBkYXRlcixcbiAgICAgICAgcmVmZXJlbmNlczogMVxuICAgICAgfSk7XG4gICAgfVxuICAgIGlkZW50aWZpZXJzLnB1c2goaWRlbnRpZmllcik7XG4gIH1cbiAgcmV0dXJuIGlkZW50aWZpZXJzO1xufVxuZnVuY3Rpb24gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucykge1xuICB2YXIgYXBpID0gb3B0aW9ucy5kb21BUEkob3B0aW9ucyk7XG4gIGFwaS51cGRhdGUob2JqKTtcbiAgdmFyIHVwZGF0ZXIgPSBmdW5jdGlvbiB1cGRhdGVyKG5ld09iaikge1xuICAgIGlmIChuZXdPYmopIHtcbiAgICAgIGlmIChuZXdPYmouY3NzID09PSBvYmouY3NzICYmIG5ld09iai5tZWRpYSA9PT0gb2JqLm1lZGlhICYmIG5ld09iai5zb3VyY2VNYXAgPT09IG9iai5zb3VyY2VNYXAgJiYgbmV3T2JqLnN1cHBvcnRzID09PSBvYmouc3VwcG9ydHMgJiYgbmV3T2JqLmxheWVyID09PSBvYmoubGF5ZXIpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgYXBpLnVwZGF0ZShvYmogPSBuZXdPYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICBhcGkucmVtb3ZlKCk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gdXBkYXRlcjtcbn1cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGxpc3QsIG9wdGlvbnMpIHtcbiAgb3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG4gIGxpc3QgPSBsaXN0IHx8IFtdO1xuICB2YXIgbGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpO1xuICByZXR1cm4gZnVuY3Rpb24gdXBkYXRlKG5ld0xpc3QpIHtcbiAgICBuZXdMaXN0ID0gbmV3TGlzdCB8fCBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgdmFyIGlkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbaV07XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4XS5yZWZlcmVuY2VzLS07XG4gICAgfVxuICAgIHZhciBuZXdMYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obmV3TGlzdCwgb3B0aW9ucyk7XG4gICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IF9pKyspIHtcbiAgICAgIHZhciBfaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tfaV07XG4gICAgICB2YXIgX2luZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoX2lkZW50aWZpZXIpO1xuICAgICAgaWYgKHN0eWxlc0luRE9NW19pbmRleF0ucmVmZXJlbmNlcyA9PT0gMCkge1xuICAgICAgICBzdHlsZXNJbkRPTVtfaW5kZXhdLnVwZGF0ZXIoKTtcbiAgICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKF9pbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIGxhc3RJZGVudGlmaWVycyA9IG5ld0xhc3RJZGVudGlmaWVycztcbiAgfTtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBtZW1vID0ge307XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZ2V0VGFyZ2V0KHRhcmdldCkge1xuICBpZiAodHlwZW9mIG1lbW9bdGFyZ2V0XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHZhciBzdHlsZVRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGFyZ2V0KTtcblxuICAgIC8vIFNwZWNpYWwgY2FzZSB0byByZXR1cm4gaGVhZCBvZiBpZnJhbWUgaW5zdGVhZCBvZiBpZnJhbWUgaXRzZWxmXG4gICAgaWYgKHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCAmJiBzdHlsZVRhcmdldCBpbnN0YW5jZW9mIHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gVGhpcyB3aWxsIHRocm93IGFuIGV4Y2VwdGlvbiBpZiBhY2Nlc3MgdG8gaWZyYW1lIGlzIGJsb2NrZWRcbiAgICAgICAgLy8gZHVlIHRvIGNyb3NzLW9yaWdpbiByZXN0cmljdGlvbnNcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBzdHlsZVRhcmdldC5jb250ZW50RG9jdW1lbnQuaGVhZDtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gaXN0YW5idWwgaWdub3JlIG5leHRcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICBtZW1vW3RhcmdldF0gPSBzdHlsZVRhcmdldDtcbiAgfVxuICByZXR1cm4gbWVtb1t0YXJnZXRdO1xufVxuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydEJ5U2VsZWN0b3IoaW5zZXJ0LCBzdHlsZSkge1xuICB2YXIgdGFyZ2V0ID0gZ2V0VGFyZ2V0KGluc2VydCk7XG4gIGlmICghdGFyZ2V0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGRuJ3QgZmluZCBhIHN0eWxlIHRhcmdldC4gVGhpcyBwcm9iYWJseSBtZWFucyB0aGF0IHRoZSB2YWx1ZSBmb3IgdGhlICdpbnNlcnQnIHBhcmFtZXRlciBpcyBpbnZhbGlkLlwiKTtcbiAgfVxuICB0YXJnZXQuYXBwZW5kQ2hpbGQoc3R5bGUpO1xufVxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRCeVNlbGVjdG9yOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKSB7XG4gIHZhciBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuICBvcHRpb25zLnNldEF0dHJpYnV0ZXMoZWxlbWVudCwgb3B0aW9ucy5hdHRyaWJ1dGVzKTtcbiAgb3B0aW9ucy5pbnNlcnQoZWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydFN0eWxlRWxlbWVudDsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMoc3R5bGVFbGVtZW50KSB7XG4gIHZhciBub25jZSA9IHR5cGVvZiBfX3dlYnBhY2tfbm9uY2VfXyAhPT0gXCJ1bmRlZmluZWRcIiA/IF9fd2VicGFja19ub25jZV9fIDogbnVsbDtcbiAgaWYgKG5vbmNlKSB7XG4gICAgc3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcIm5vbmNlXCIsIG5vbmNlKTtcbiAgfVxufVxubW9kdWxlLmV4cG9ydHMgPSBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXM7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopIHtcbiAgdmFyIGNzcyA9IFwiXCI7XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChvYmouc3VwcG9ydHMsIFwiKSB7XCIpO1xuICB9XG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJAbWVkaWEgXCIuY29uY2F0KG9iai5tZWRpYSwgXCIge1wiKTtcbiAgfVxuICB2YXIgbmVlZExheWVyID0gdHlwZW9mIG9iai5sYXllciAhPT0gXCJ1bmRlZmluZWRcIjtcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIkBsYXllclwiLmNvbmNhdChvYmoubGF5ZXIubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChvYmoubGF5ZXIpIDogXCJcIiwgXCIge1wiKTtcbiAgfVxuICBjc3MgKz0gb2JqLmNzcztcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgdmFyIHNvdXJjZU1hcCA9IG9iai5zb3VyY2VNYXA7XG4gIGlmIChzb3VyY2VNYXAgJiYgdHlwZW9mIGJ0b2EgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjc3MgKz0gXCJcXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LFwiLmNvbmNhdChidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShzb3VyY2VNYXApKSkpLCBcIiAqL1wiKTtcbiAgfVxuXG4gIC8vIEZvciBvbGQgSUVcbiAgLyogaXN0YW5idWwgaWdub3JlIGlmICAqL1xuICBvcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xufVxuZnVuY3Rpb24gcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCkge1xuICAvLyBpc3RhbmJ1bCBpZ25vcmUgaWZcbiAgaWYgKHN0eWxlRWxlbWVudC5wYXJlbnROb2RlID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHN0eWxlRWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudCk7XG59XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZG9tQVBJKG9wdGlvbnMpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHJldHVybiB7XG4gICAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZSgpIHt9LFxuICAgICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7fVxuICAgIH07XG4gIH1cbiAgdmFyIHN0eWxlRWxlbWVudCA9IG9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpO1xuICByZXR1cm4ge1xuICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKG9iaikge1xuICAgICAgYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopO1xuICAgIH0sXG4gICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7XG4gICAgICByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KTtcbiAgICB9XG4gIH07XG59XG5tb2R1bGUuZXhwb3J0cyA9IGRvbUFQSTsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCkge1xuICBpZiAoc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQpIHtcbiAgICBzdHlsZUVsZW1lbnQuc3R5bGVTaGVldC5jc3NUZXh0ID0gY3NzO1xuICB9IGVsc2Uge1xuICAgIHdoaWxlIChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCkge1xuICAgICAgc3R5bGVFbGVtZW50LnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKTtcbiAgICB9XG4gICAgc3R5bGVFbGVtZW50LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGNzcykpO1xuICB9XG59XG5tb2R1bGUuZXhwb3J0cyA9IHN0eWxlVGFnVHJhbnNmb3JtOyIsImltcG9ydCBEYXkgZnJvbSAnLi9kYXknO1xuXG5mdW5jdGlvbiBBcHBDb250cm9sbGVyKCkge1xuICAvLyBTdG9yZXMgYWxsIHdlYXRoZXIgZGF0YSBhcyBEYXkgb2JqZWN0c1xuICBsZXQgZGF5cyA9IFtdO1xuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIERBWSBNQU5BR0VNRU5UXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgLy8gQ3JlYXRlIGEgbmV3IERheSBvYmplY3QgZnJvbSB0aGUgcHJvdmlkZWQgd2VhdGhlciBkYXRhXG4gIC8vIGFuZCBhZGQgaXQgdG8gdGhlIGRheXMgY29sbGVjdGlvbi5cbiAgZnVuY3Rpb24gYWRkRGF5KFxuICAgIGRhdGUsXG4gICAgdGVtcGVyYXR1cmUsXG4gICAgY29uZGl0aW9uLFxuICAgIGZlZWxzbGlrZSxcbiAgICBodW1pZGl0eSxcbiAgICB3aW5kc3BlZWRcbiAgKSB7XG4gICAgY29uc3QgZGF5ID0gbmV3IERheShcbiAgICAgIGRhdGUsXG4gICAgICB0ZW1wZXJhdHVyZSxcbiAgICAgIGNvbmRpdGlvbixcbiAgICAgIGZlZWxzbGlrZSxcbiAgICAgIGh1bWlkaXR5LFxuICAgICAgd2luZHNwZWVkXG4gICAgKTtcblxuICAgIGRheXMucHVzaChkYXkpO1xuICB9XG5cbiAgLy8gUmV0dXJuIGEgY29weSBvZiB0aGUgZGF5cyBhcnJheSBzbyB0aGUgb3JpZ2luYWxcbiAgLy8gY29sbGVjdGlvbiBjYW5ub3QgYmUgZGlyZWN0bHkgbW9kaWZpZWQgZnJvbSBvdXRzaWRlLlxuICBmdW5jdGlvbiBnZXREYXlzKCkge1xuICAgIGNvbnN0IG5ld0RheXMgPSBkYXlzLm1hcCgoZGF5KSA9PiBkYXkpO1xuICAgIHJldHVybiBuZXdEYXlzO1xuICB9XG5cbiAgLy8gUmVtb3ZlIGFsbCBzdG9yZWQgd2VhdGhlciBkYXRhLlxuICAvLyBVc2VkIHdoZW4gc2VhcmNoaW5nIGZvciBhIG5ldyBjaXR5IG9yIHJlZnJlc2hpbmdcbiAgLy8gdGhlIGN1cnJlbnQgd2VhdGhlciBpbmZvcm1hdGlvbi5cbiAgZnVuY3Rpb24gcmVzZXREYXlzKCkge1xuICAgIGRheXMgPSBbXTtcbiAgfVxuXG4gIC8vIEV4cG9zZSBvbmx5IHRoZSBmdW5jdGlvbnMgcmVxdWlyZWQgYnkgb3RoZXIgbW9kdWxlcy5cbiAgcmV0dXJuIHtcbiAgICBhZGREYXksXG4gICAgZ2V0RGF5cyxcbiAgICByZXNldERheXMsXG4gIH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IEFwcENvbnRyb2xsZXI7IiwiLy8gTWFwIEphdmFTY3JpcHQncyBudW1lcmljIGRheSBpbmRleCAoMOKAkzYpXG4vLyB0byB0aGUgY29ycmVzcG9uZGluZyBkYXkgbmFtZS5cbmNvbnN0IGRheXMgPSBbXG4gICdTdW5kYXknLFxuICAnTW9uZGF5JyxcbiAgJ1R1ZXNkYXknLFxuICAnV2VkbmVzZGF5JyxcbiAgJ1RodXJzZGF5JyxcbiAgJ0ZyaWRheScsXG4gICdTYXR1cmRheScsXG5dO1xuXG5mdW5jdGlvbiBEYXkoZGF0ZSwgdGVtcGVyYXR1cmUsIGNvbmRpdGlvbiwgZmVlbHNsaWtlLCBodW1pZGl0eSwgd2luZHNwZWVkKSB7XG4gIC8vIENvbnZlcnQgdGhlIEFQSSBkYXRlIHN0cmluZyBpbnRvIGEgSmF2YVNjcmlwdCBEYXRlIG9iamVjdFxuICAvLyBzbyB0aGF0IHdlIGNhbiBkZXRlcm1pbmUgdGhlIGRheSBvZiB0aGUgd2Vlay5cbiAgY29uc3QgZGF5ID0gbmV3IERhdGUoZGF0ZSk7XG5cbiAgLy8gZ2V0RGF5KCkgcmV0dXJuczpcbiAgLy8gMCA9IFN1bmRheSwgMSA9IE1vbmRheSwgLi4uLCA2ID0gU2F0dXJkYXkuXG4gIGNvbnN0IHdlZWtEYXkgPSBkYXkuZ2V0RGF5KCk7XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gR0VUVEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gIC8vIFJldHVybiB0aGUgZGF0ZSBhc3NvY2lhdGVkIHdpdGggdGhpcyB3ZWF0aGVyIHJlY29yZC5cbiAgZnVuY3Rpb24gZ2V0RGF0ZSgpIHtcbiAgICByZXR1cm4gZGF0ZTtcbiAgfVxuXG4gIC8vIFJldHVybiB0aGUgbmFtZSBvZiB0aGUgZGF5IG9mIHRoZSB3ZWVrLlxuICBmdW5jdGlvbiBnZXRXZWVrRGF5KCkge1xuICAgIHJldHVybiBkYXlzW3dlZWtEYXldO1xuICB9XG5cbiAgLy8gUmV0dXJuIHRoZSB0ZW1wZXJhdHVyZSBmb3IgdGhpcyBkYXkuXG4gIGZ1bmN0aW9uIGdldFRlbXBlcmF0dXJlKCkge1xuICAgIHJldHVybiB0ZW1wZXJhdHVyZTtcbiAgfVxuXG4gIC8vIFJldHVybiB0aGUgd2VhdGhlciBjb25kaXRpb24gZm9yIHRoaXMgZGF5LlxuICBmdW5jdGlvbiBnZXRDb25kaXRpb24oKSB7XG4gICAgcmV0dXJuIGNvbmRpdGlvbjtcbiAgfVxuXG4gIC8vIFJldHVybiB0aGUgXCJmZWVscyBsaWtlXCIgdGVtcGVyYXR1cmUgZm9yIHRoaXMgZGF5LlxuICBmdW5jdGlvbiBnZXRGZWVsc0xpa2UoKSB7XG4gICAgcmV0dXJuIGZlZWxzbGlrZTtcbiAgfVxuXG4gIC8vIFJldHVybiB0aGUgaHVtaWRpdHkgcGVyY2VudGFnZSBmb3IgdGhpcyBkYXkuXG4gIGZ1bmN0aW9uIGdldEh1bWlkaXR5KCkge1xuICAgIHJldHVybiBodW1pZGl0eTtcbiAgfVxuXG4gIC8vIFJldHVybiB0aGUgd2luZCBzcGVlZCBmb3IgdGhpcyBkYXkuXG4gIGZ1bmN0aW9uIGdldFdpbmRzcGVlZCgpIHtcbiAgICByZXR1cm4gd2luZHNwZWVkO1xuICB9XG5cbiAgLy8gRXhwb3NlIG9ubHkgdGhlIGdldHRlciBmdW5jdGlvbnMgc28gdGhhdCB0aGVcbiAgLy8gd2VhdGhlciBkYXRhIHJlbWFpbnMgcHJpdmF0ZSBhbmQgY2Fubm90IGJlXG4gIC8vIGRpcmVjdGx5IG1vZGlmaWVkIGZyb20gb3V0c2lkZSB0aGUgRGF5IG9iamVjdC5cbiAgcmV0dXJuIHtcbiAgICBnZXREYXRlLFxuICAgIGdldFdlZWtEYXksXG4gICAgZ2V0VGVtcGVyYXR1cmUsXG4gICAgZ2V0Q29uZGl0aW9uLFxuICAgIGdldEZlZWxzTGlrZSxcbiAgICBnZXRIdW1pZGl0eSxcbiAgICBnZXRXaW5kc3BlZWQsXG4gIH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IERheTsiLCJpbXBvcnQgQXBwQ29udHJvbGxlciBmcm9tICcuL2FwcENvbnRyb2xsZXInO1xuaW1wb3J0IGltZyBmcm9tICcuL2Fzc2V0cy93ZWF0aGVySWNvbi5zdmcnO1xuXG5mdW5jdGlvbiBEaXNwbGF5Q29udHJvbGxlcigpIHtcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gRE9NIEVMRU1FTlRTXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG5cbiAgLy8gU2VhcmNoIGZvcm0gZWxlbWVudHNcbiAgY29uc3QgaW5wdXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdpbnB1dCcpO1xuICBjb25zdCBzZWFyY2hCdXR0b24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjc2VhcmNoLWZvcm0gPiBidXR0b24nKTtcblxuICAvLyBNYWluIHBhZ2UgZWxlbWVudHNcbiAgY29uc3QgbWFpbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ21haW4nKTtcbiAgY29uc3QgbG9nbyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2ltZycpO1xuXG4gIC8vIFRlbXBlcmF0dXJlIHVuaXQgdG9nZ2xlXG4gIGNvbnN0IHRvZ2dsZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyN0ZW1wZXJhdHVyZS10b2dnbGUnKTtcblxuICAvLyBFcnJvciBtb2RhbCBlbGVtZW50c1xuICBjb25zdCBlcnJvck1vZGFsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI2Vycm9yLW1vZGFsJyk7XG4gIGNvbnN0IGNsb3NlRXJyb3JNb2RhbEJ1dHRvbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgJyNjbG9zZS1lcnJvci1tb2RhbCdcbiAgKTtcblxuICAvLyBMb2FkaW5nIG92ZXJsYXlcbiAgY29uc3QgbG9hZGVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI2xvYWRlcicpO1xuXG4gIC8vIFNldCB0aGUgd2VhdGhlciBhcHAgbG9nb1xuICBsb2dvLnNyYyA9IGltZztcblxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIEFQUExJQ0FUSU9OIFNUQVRFXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG5cbiAgLy8gU3RvcmVzIHRoZSByYXcgcmVzcG9uc2UgcmVjZWl2ZWQgZnJvbSB0aGUgQVBJXG4gIGxldCBkYXRhID0gbnVsbDtcblxuICAvLyBTdG9yZXMgdGhlIEFwcENvbnRyb2xsZXIgaW5zdGFuY2UgcmVzcG9uc2libGVcbiAgLy8gZm9yIG1hbmFnaW5nIERheSBvYmplY3RzXG4gIGxldCBhcHBDb250cm9sbGVyID0gbnVsbDtcblxuICAvLyBTdG9yZXMgdGhlIG5hbWUgb2YgdGhlIGN1cnJlbnRseSBzZWFyY2hlZCBjaXR5XG4gIGxldCBjaXR5TmFtZSA9ICcnO1xuXG4gIC8vIEZhaHJlbmhlaXQgaXMgdGhlIGRlZmF1bHQgdGVtcGVyYXR1cmUgdW5pdFxuICBsZXQgdW5pdCA9ICdGYWhyZW5oZWl0JztcblxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIFRFTVBFUkFUVVJFIENPTlZFUlNJT05cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuICAvLyBDb252ZXJ0IENlbHNpdXMgdG8gRmFocmVuaGVpdCBhbmQgcm91bmQgdGhlXG4gIC8vIHJlc3VsdCB0byBhIG1heGltdW0gb2Ygb25lIGRlY2ltYWwgcGxhY2UuXG4gIGZ1bmN0aW9uIGNlbHNpdXNUb0ZhaHJlbmhlaXQoY2Vsc2l1cykge1xuICAgIHJldHVybiBOdW1iZXIoKChjZWxzaXVzICogOSkgLyA1ICsgMzIpLnRvRml4ZWQoMSkpO1xuICB9XG5cbiAgLy8gQ29udmVydCBGYWhyZW5oZWl0IHRvIENlbHNpdXMgYW5kIHJvdW5kIHRoZVxuICAvLyByZXN1bHQgdG8gYSBtYXhpbXVtIG9mIG9uZSBkZWNpbWFsIHBsYWNlLlxuICBmdW5jdGlvbiBmYWhyZW5oZWl0VG9DZWxzaXVzKGZhaHJlbmhlaXQpIHtcbiAgICByZXR1cm4gTnVtYmVyKCgoKGZhaHJlbmhlaXQgLSAzMikgKiA1KSAvIDkpLnRvRml4ZWQoMSkpO1xuICB9XG5cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyBMT0FERVJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuICAvLyBEaXNwbGF5IHRoZSBsb2FkaW5nIG92ZXJsYXkgd2hpbGUgdGhlIEFQSSByZXF1ZXN0XG4gIC8vIGlzIGJlaW5nIHByb2Nlc3NlZC5cbiAgZnVuY3Rpb24gc2hvd0xvYWRlcigpIHtcbiAgICBsb2FkZXIuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gIH1cblxuICAvLyBIaWRlIHRoZSBsb2FkaW5nIG92ZXJsYXkgb25jZSB0aGUgQVBJIHJlcXVlc3RcbiAgLy8gaGFzIGZpbmlzaGVkLlxuICBmdW5jdGlvbiBoaWRlTG9hZGVyKCkge1xuICAgIGxvYWRlci5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgfVxuXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gVEVNUEVSQVRVUkUgRk9STUFUVElOR1xuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuXG4gIC8vIENvbnZlcnQgYWxsIHRlbXBlcmF0dXJlcyBjdXJyZW50bHkgZGlzcGxheWVkIG9uXG4gIC8vIHRoZSBwYWdlIHdoZW4gdGhlIHVzZXIgc3dpdGNoZXMgdGVtcGVyYXR1cmUgdW5pdHMuXG4gIGZ1bmN0aW9uIGZvcm1hdFRlbXBlcmF0dXJlKCkge1xuICAgIGNvbnN0IHRlbXBlcmF0dXJlRmllbGRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICcuZm9yZWNhc3QtdGVtcGVyYXR1cmUsICN0ZW1wZXJhdHVyZSdcbiAgICApO1xuXG4gICAgdGVtcGVyYXR1cmVGaWVsZHMuZm9yRWFjaCgodGVtcGVyYXR1cmVGaWVsZCkgPT4ge1xuICAgICAgLy8gRXh0cmFjdCB0aGUgbnVtZXJpYyB0ZW1wZXJhdHVyZSBmcm9tIHRoZVxuICAgICAgLy8gZXhpc3RpbmcgdGV4dCwgZS5nLiBcIjc3wrBGXCIg4oaSIDc3LlxuICAgICAgY29uc3QgcHJldmlvdXNUZW1wZXJhdHVyZSA9IHRlbXBlcmF0dXJlRmllbGQudGV4dENvbnRlbnQ7XG4gICAgICBjb25zdCBwcmV2aW91c1ZhbHVlID0gcGFyc2VGbG9hdChwcmV2aW91c1RlbXBlcmF0dXJlKTtcblxuICAgICAgLy8gQ29udmVydCB0aGUgZGlzcGxheWVkIHZhbHVlIGJhc2VkIG9uIHRoZVxuICAgICAgLy8gY3VycmVudGx5IHNlbGVjdGVkIHRlbXBlcmF0dXJlIHVuaXQuXG4gICAgICBpZiAodW5pdCA9PT0gJ0ZhaHJlbmhlaXQnKSB7XG4gICAgICAgIHRlbXBlcmF0dXJlRmllbGQudGV4dENvbnRlbnQgPVxuICAgICAgICAgIGAke2NlbHNpdXNUb0ZhaHJlbmhlaXQocHJldmlvdXNWYWx1ZSl9wrBGYDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRlbXBlcmF0dXJlRmllbGQudGV4dENvbnRlbnQgPVxuICAgICAgICAgIGAke2ZhaHJlbmhlaXRUb0NlbHNpdXMocHJldmlvdXNWYWx1ZSl9wrBDYDtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gREFUQSBNQU5BR0VNRU5UXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG5cbiAgLy8gQ2xlYXIgYWxsIGN1cnJlbnRseSBkaXNwbGF5ZWQgd2VhdGhlciBpbmZvcm1hdGlvblxuICAvLyBhbmQgcmVzZXQgdGhlIGFwcGxpY2F0aW9uIHN0YXRlLlxuICBmdW5jdGlvbiByZWZyZXNoKCkge1xuICAgIGNpdHlOYW1lID0gJyc7XG4gICAgZGF0YSA9IG51bGw7XG5cbiAgICBhcHBDb250cm9sbGVyLnJlc2V0RGF5cygpO1xuXG4gICAgbWFpbi5pbm5lckhUTUwgPSAnJztcbiAgfVxuXG4gIC8vIEZldGNoIHdlYXRoZXIgaW5mb3JtYXRpb24gZm9yIHRoZSBzcGVjaWZpZWQgY2l0eVxuICAvLyBmcm9tIHRoZSBWaXN1YWwgQ3Jvc3NpbmcgV2VhdGhlciBBUEkuXG4gIGFzeW5jIGZ1bmN0aW9uIGNyZWF0ZURhdGFPYmplY3QoY2l0eU5hbWUpIHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKFxuICAgICAgYGh0dHBzOi8vd2VhdGhlci52aXN1YWxjcm9zc2luZy5jb20vVmlzdWFsQ3Jvc3NpbmdXZWJTZXJ2aWNlcy9yZXN0L3NlcnZpY2VzL3RpbWVsaW5lLyR7Y2l0eU5hbWV9P3VuaXRHcm91cD11cyZrZXk9JHtWSVNVQUxfQ1JPU1NJTkdfQVBJX0tFWX0mY29udGVudFR5cGU9anNvbmBcbiAgICApO1xuXG4gICAgLy8gZmV0Y2goKSBvbmx5IHJlamVjdHMgb24gbmV0d29yay1sZXZlbCBmYWlsdXJlcy5cbiAgICAvLyBDaGVjayByZXNwb25zZS5vayB0byBjYXRjaCBIVFRQIGVycm9ycyBzdWNoIGFzXG4gICAgLy8gNDAwLCA0MDQsIG9yIDUwMC5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ZhaWxlZCB0byBmZXRjaCB3ZWF0aGVyIGRhdGEnKTtcbiAgICB9XG5cbiAgICAvLyBDb252ZXJ0IHRoZSBBUEkgcmVzcG9uc2UgaW50byBhIEphdmFTY3JpcHQgb2JqZWN0LlxuICAgIGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gIH1cblxuICAvLyBDb252ZXJ0IHRoZSByYXcgQVBJIHJlc3BvbnNlIGludG8gRGF5IG9iamVjdHNcbiAgLy8gbWFuYWdlZCBieSBBcHBDb250cm9sbGVyLlxuICBmdW5jdGlvbiBjcmVhdGVCYWNrZW5kKCkge1xuICAgIGlmIChkYXRhID09PSBudWxsKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU3RvcmUgdGhlIGNpdHkgbmFtZSByZXR1cm5lZCBieSB0aGUgQVBJLlxuICAgIGNpdHlOYW1lID0gZGF0YS5hZGRyZXNzO1xuXG4gICAgLy8gQ3JlYXRlIGEgRGF5IG9iamVjdCBmb3IgZXZlcnkgZm9yZWNhc3QgZGF5LlxuICAgIGRhdGEuZGF5cy5mb3JFYWNoKChkYXkpID0+IHtcbiAgICAgIGNvbnN0IGRhdGUgPSBkYXkuZGF0ZXRpbWU7XG4gICAgICBjb25zdCB0ZW1wZXJhdHVyZSA9IGRheS50ZW1wO1xuICAgICAgY29uc3QgY29uZGl0aW9uID0gZGF5LmNvbmRpdGlvbnM7XG4gICAgICBjb25zdCBmZWVsc2xpa2UgPSBkYXkuZmVlbHNsaWtlO1xuICAgICAgY29uc3QgaHVtaWRpdHkgPSBkYXkuaHVtaWRpdHk7XG4gICAgICBjb25zdCB3aW5kc3BlZWQgPSBkYXkud2luZHNwZWVkO1xuXG4gICAgICBhcHBDb250cm9sbGVyLmFkZERheShcbiAgICAgICAgZGF0ZSxcbiAgICAgICAgdGVtcGVyYXR1cmUsXG4gICAgICAgIGNvbmRpdGlvbixcbiAgICAgICAgZmVlbHNsaWtlLFxuICAgICAgICBodW1pZGl0eSxcbiAgICAgICAgd2luZHNwZWVkXG4gICAgICApO1xuICAgIH0pO1xuICB9XG5cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyBQQUdFIFJFTkRFUklOR1xuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuXG4gIC8vIFJlbmRlciB0b2RheSdzIHdlYXRoZXIgYW5kIHRoZSB1cGNvbWluZyBmb3JlY2FzdFxuICAvLyB1c2luZyB0aGUgZGF0YSBzdG9yZWQgaW4gQXBwQ29udHJvbGxlci5cbiAgZnVuY3Rpb24gcmVuZGVyUGFnZSgpIHtcbiAgICBpZiAoZGF0YSA9PT0gbnVsbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGRheXMgPSBhcHBDb250cm9sbGVyLmdldERheXMoKTtcbiAgICBjb25zdCB0b2RheSA9IGRheXNbMF07XG5cbiAgICAvLyBFdmVyeSBuZXcgc2VhcmNoIHN0YXJ0cyB3aXRoIEZhaHJlbmhlaXQgYXMgdGhlXG4gICAgLy8gZGVmYXVsdCBkaXNwbGF5IHVuaXQuXG4gICAgdG9nZ2xlLmNoZWNrZWQgPSB0cnVlO1xuICAgIHVuaXQgPSAnRmFocmVuaGVpdCc7XG5cblxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBUT0RBWSdTIFdFQVRIRVIgREFUQVxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgIGNvbnN0IHRlbXBlcmF0dXJlID0gdG9kYXkuZ2V0VGVtcGVyYXR1cmUoKTtcbiAgICBjb25zdCBjb25kaXRpb24gPSB0b2RheS5nZXRDb25kaXRpb24oKTtcbiAgICBjb25zdCBmZWVsc2xpa2UgPSB0b2RheS5nZXRGZWVsc0xpa2UoKTtcbiAgICBjb25zdCBodW1pZGl0eSA9IHRvZGF5LmdldEh1bWlkaXR5KCk7XG4gICAgY29uc3Qgd2luZHNwZWVkID0gdG9kYXkuZ2V0V2luZHNwZWVkKCk7XG5cblxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBUT0RBWSdTIFdFQVRIRVIgQ0FSRFxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgIGNvbnN0IHRvZGF5Q2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NlY3Rpb24nKTtcblxuICAgIHRvZGF5Q2FyZC5pZCA9ICd3ZWF0aGVyLWNvbnRhaW5lcic7XG5cbiAgICB0b2RheUNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGgyIGlkPVwiY2l0eS1uYW1lXCI+JHtjaXR5TmFtZX08L2gyPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwid2VhdGhlci1pbmZvXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0ZW1wZXJhdHVyZVwiPlxuICAgICAgICAgIDxwIGlkPVwidGVtcGVyYXR1cmVcIj4ke3RlbXBlcmF0dXJlfcKwRjwvcD5cbiAgICAgICAgICA8cCBpZD1cImNvbmRpdGlvblwiPiR7Y29uZGl0aW9ufTwvcD5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRldGFpbHNcIj5cbiAgICAgICAgICA8cD5GZWVscyBsaWtlOiA8c3BhbiBpZD1cImZlZWxzLWxpa2VcIj4ke2ZlZWxzbGlrZX3CsEY8L3NwYW4+PC9wPlxuICAgICAgICAgIDxwPkh1bWlkaXR5OiA8c3BhbiBpZD1cImh1bWlkaXR5XCI+JHtodW1pZGl0eX0lPC9zcGFuPjwvcD5cbiAgICAgICAgICA8cD5XaW5kOiA8c3BhbiBpZD1cIndpbmRcIj4ke3dpbmRzcGVlZH0ga20vaDwvc3Bhbj48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIG1haW4uYXBwZW5kQ2hpbGQodG9kYXlDYXJkKTtcblxuXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgIC8vIEZPUkVDQVNUIFNFQ1RJT05cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICBjb25zdCBmb3JlY2FzdFNlY3Rpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzZWN0aW9uJyk7XG5cbiAgICBmb3JlY2FzdFNlY3Rpb24uaW5uZXJIVE1MID0gYFxuICAgICAgPHNlY3Rpb24gaWQ9XCJmb3JlY2FzdFwiPlxuICAgICAgICA8aDI+OS1EYXkgRm9yZWNhc3Q8L2gyPlxuXG4gICAgICAgIDxkaXYgaWQ9XCJmb3JlY2FzdC1ncmlkXCI+PC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcblxuICAgIG1haW4uYXBwZW5kQ2hpbGQoZm9yZWNhc3RTZWN0aW9uKTtcblxuICAgIGNvbnN0IGZvcmVjYXN0R3JpZCA9XG4gICAgICBmb3JlY2FzdFNlY3Rpb24ucXVlcnlTZWxlY3RvcignI2ZvcmVjYXN0LWdyaWQnKTtcblxuXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgIC8vIEZPUkVDQVNUIENBUkRTXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgLy8gVGhlIGZpcnN0IERheSBvYmplY3QgcmVwcmVzZW50cyB0b2RheS5cbiAgICAvLyBUaGVyZWZvcmUsIHN0YXJ0IHJlbmRlcmluZyBmcm9tIGluZGV4IDEuXG4gICAgLy9cbiAgICAvLyBUaGUgbG9vcCBjdXJyZW50bHkgcmVuZGVycyB0aGUgZGVzaXJlZCBudW1iZXJcbiAgICAvLyBvZiB1cGNvbWluZyBmb3JlY2FzdCBkYXlzLlxuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgZGF5cy5sZW5ndGggLSA1OyBpKyspIHtcbiAgICAgIC8vIERpc3BsYXkgXCJUb21vcnJvd1wiIGZvciB0aGUgZmlyc3QgZm9yZWNhc3QgZGF5LlxuICAgICAgLy8gQWxsIHN1YnNlcXVlbnQgZGF5cyB1c2UgdGhlaXIgYWN0dWFsIHdlZWtkYXkuXG4gICAgICBjb25zdCB3ZWVrRGF5ID1cbiAgICAgICAgaSAhPT0gMSA/IGRheXNbaV0uZ2V0V2Vla0RheSgpIDogJ1RvbW9ycm93JztcblxuICAgICAgY29uc3QgY29uZGl0aW9uID0gZGF5c1tpXS5nZXRDb25kaXRpb24oKTtcbiAgICAgIGNvbnN0IHRlbXBlcmF0dXJlID0gZGF5c1tpXS5nZXRUZW1wZXJhdHVyZSgpO1xuXG4gICAgICBjb25zdCBmb3JlY2FzdENhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblxuICAgICAgZm9yZWNhc3RDYXJkLmNsYXNzTGlzdC5hZGQoJ2ZvcmVjYXN0LWNhcmQnKTtcblxuICAgICAgZm9yZWNhc3RDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGgzPiR7d2Vla0RheX08L2gzPlxuICAgICAgICA8cCBjbGFzcz1cImZvcmVjYXN0LWNvbmRpdGlvblwiPiR7Y29uZGl0aW9ufTwvcD5cbiAgICAgICAgPHAgY2xhc3M9XCJmb3JlY2FzdC10ZW1wZXJhdHVyZVwiPiR7dGVtcGVyYXR1cmV9wrBGPC9wPlxuICAgICAgYDtcblxuICAgICAgZm9yZWNhc3RHcmlkLmFwcGVuZENoaWxkKGZvcmVjYXN0Q2FyZCk7XG4gICAgfVxuICB9XG5cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyBFVkVOVCBMSVNURU5FUlNcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuICBmdW5jdGlvbiBhZGRFdmVudExpc3RlbmVycygpIHtcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gU0VBUkNIIEJVVFRPTlxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgIC8vIEZldGNoIGFuZCBkaXNwbGF5IHdlYXRoZXIgaW5mb3JtYXRpb24gd2hlbiB0aGVcbiAgICAvLyB1c2VyIGNsaWNrcyB0aGUgU2VhcmNoIGJ1dHRvbi5cbiAgICBzZWFyY2hCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICAvLyBEbyBub3RoaW5nIGlmIHRoZSBzZWFyY2ggZmllbGQgaXMgZW1wdHkuXG4gICAgICBpZiAoaW5wdXQudmFsdWUgPT09ICcnKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gU2hvdyB0aGUgbG9hZGVyIGJlZm9yZSBzdGFydGluZyB0aGUgQVBJIHJlcXVlc3QuXG4gICAgICBzaG93TG9hZGVyKCk7XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIFJlbW92ZSB0aGUgcHJldmlvdXMgd2VhdGhlciBpbmZvcm1hdGlvbi5cbiAgICAgICAgcmVmcmVzaCgpO1xuXG4gICAgICAgIC8vIEZldGNoIHdlYXRoZXIgaW5mb3JtYXRpb24gZm9yIHRoZSBzZWFyY2hlZCBjaXR5LlxuICAgICAgICBhd2FpdCBjcmVhdGVEYXRhT2JqZWN0KGlucHV0LnZhbHVlKTtcblxuICAgICAgICAvLyBDb252ZXJ0IEFQSSBkYXRhIGludG8gRGF5IG9iamVjdHMuXG4gICAgICAgIGNyZWF0ZUJhY2tlbmQoKTtcblxuICAgICAgICAvLyBEaXNwbGF5IHRoZSBuZXdseSBmZXRjaGVkIHdlYXRoZXIgaW5mb3JtYXRpb24uXG4gICAgICAgIHJlbmRlclBhZ2UoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBEaXNwbGF5IHRoZSBlcnJvciBtb2RhbCBpZiBzb21ldGhpbmcgZ29lcyB3cm9uZ1xuICAgICAgICAvLyB3aGlsZSBmZXRjaGluZyBvciBwcm9jZXNzaW5nIHRoZSB3ZWF0aGVyIGRhdGEuXG4gICAgICAgIGVycm9yTW9kYWwuc2hvd01vZGFsKCk7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICAvLyBBbHdheXMgaGlkZSB0aGUgbG9hZGVyIHJlZ2FyZGxlc3Mgb2Ygd2hldGhlclxuICAgICAgICAvLyB0aGUgcmVxdWVzdCBzdWNjZWVkcyBvciBmYWlscy5cbiAgICAgICAgaGlkZUxvYWRlcigpO1xuXG4gICAgICAgIC8vIENsZWFyIHRoZSBzZWFyY2ggZmllbGQgYWZ0ZXIgdGhlIHJlcXVlc3QgZmluaXNoZXMuXG4gICAgICAgIGlucHV0LnZhbHVlID0gJyc7XG4gICAgICB9XG4gICAgfSk7XG5cblxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBURU1QRVJBVFVSRSBVTklUIFRPR0dMRVxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgIC8vIFN3aXRjaCBiZXR3ZWVuIEZhaHJlbmhlaXQgYW5kIENlbHNpdXMgd2hlbmV2ZXJcbiAgICAvLyB0aGUgdXNlciBjaGFuZ2VzIHRoZSB0b2dnbGUuXG4gICAgdG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgIGlmICh1bml0ID09PSAnRmFocmVuaGVpdCcpIHtcbiAgICAgICAgdW5pdCA9ICdDZWxzaXVzJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVuaXQgPSAnRmFocmVuaGVpdCc7XG4gICAgICB9XG5cbiAgICAgIC8vIFVwZGF0ZSBhbGwgdGVtcGVyYXR1cmVzIGN1cnJlbnRseSBkaXNwbGF5ZWQuXG4gICAgICBmb3JtYXRUZW1wZXJhdHVyZSgpO1xuICAgIH0pO1xuXG5cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gRVJST1IgTU9EQUxcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAvLyBDbG9zZSB0aGUgZXJyb3IgbW9kYWwgYW5kIGNsZWFyIHRoZSBjdXJyZW50XG4gICAgLy8gd2VhdGhlciBkYXRhIHdoZW4gdGhlIHVzZXIgY2xpY2tzIE9LLlxuICAgIGNsb3NlRXJyb3JNb2RhbEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHJlZnJlc2goKTtcbiAgICAgIGVycm9yTW9kYWwuY2xvc2UoKTtcbiAgICB9KTtcbiAgfVxuXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gSU5JVElBTElaQVRJT05cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuICAvLyBDcmVhdGUgdGhlIEFwcENvbnRyb2xsZXIgcmVzcG9uc2libGUgZm9yIG1hbmFnaW5nXG4gIC8vIGFsbCBEYXkgb2JqZWN0cyBpbiB0aGUgYXBwbGljYXRpb24uXG4gIGZ1bmN0aW9uIGluaXQoKSB7XG4gICAgYXBwQ29udHJvbGxlciA9IG5ldyBBcHBDb250cm9sbGVyKCk7XG4gIH1cblxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIFBVQkxJQyBNRVRIT0RTXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG5cbiAgLy8gRXhwb3NlIG9ubHkgdGhlIGZ1bmN0aW9ucyBuZWVkZWQgYnkgaW5kZXguanMuXG4gIHJldHVybiB7XG4gICAgaW5pdCxcbiAgICBhZGRFdmVudExpc3RlbmVycyxcbiAgfTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgRGlzcGxheUNvbnRyb2xsZXI7IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxuY29uc3QgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHRjb25zdCBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0Y29uc3QgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHRpZDogbW9kdWxlSWQsXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRpZiAoIShtb2R1bGVJZCBpbiBfX3dlYnBhY2tfbW9kdWxlc19fKSkge1xuXHRcdGRlbGV0ZSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRcdGNvbnN0IGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHRjb25zdCBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuXHRcdCgpID0+IChtb2R1bGVbJ2RlZmF1bHQnXSkgOlxuXHRcdCgpID0+IChtb2R1bGUpO1xuXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCB7IGE6IGdldHRlciB9KTtcblx0cmV0dXJuIGdldHRlcjtcbn07IiwiLy8gZGVmaW5lIGdldHRlci92YWx1ZSBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0aWYoQXJyYXkuaXNBcnJheShkZWZpbml0aW9uKSkge1xuXHRcdHZhciBpID0gMDtcblx0XHR3aGlsZShpIDwgZGVmaW5pdGlvbi5sZW5ndGgpIHtcblx0XHRcdHZhciBrZXkgPSBkZWZpbml0aW9uW2krK107XG5cdFx0XHR2YXIgYmluZGluZyA9IGRlZmluaXRpb25baSsrXTtcblx0XHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0XHRpZihiaW5kaW5nID09PSAwKSB7XG5cdFx0XHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogZGVmaW5pdGlvbltpKytdIH0pO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBiaW5kaW5nIH0pO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgaWYoYmluZGluZyA9PT0gMCkgeyBpKys7IH1cblx0XHR9XG5cdH0gZWxzZSB7XG5cdFx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsImxldCBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG5jb25zdCBkb2N1bWVudCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5kb2N1bWVudDtcbmlmICghc2NyaXB0VXJsICYmIGRvY3VtZW50KSB7XG5cdGlmIChkb2N1bWVudC5jdXJyZW50U2NyaXB0Py50YWdOYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdTQ1JJUFQnKVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdGNvbnN0IHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0bGV0IGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsIl9fd2VicGFja19yZXF1aXJlX18ubmMgPSB1bmRlZmluZWQ7IiwiaW1wb3J0IERpc3BsYXlDb250cm9sbGVyIGZyb20gJy4vZGlzcGxheUNvbnRyb2xsZXInO1xuaW1wb3J0ICcuL3N0eWxlLmNzcyc7XG5cbmNvbnN0IGRpc3BsYXlDb250cm9sbGVyID0gRGlzcGxheUNvbnRyb2xsZXIoKTtcbmRpc3BsYXlDb250cm9sbGVyLmluaXQoKTtcbmRpc3BsYXlDb250cm9sbGVyLmFkZEV2ZW50TGlzdGVuZXJzKCk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=