"use strict";

/*==================================================

    UNIVERSAL EDITION
    A.R.C.S.

    Version 3.4.0 Modular Edition

    state.js

==================================================*/


const App = {
    state: "READY",

    entries: [],
    selectedEntry: null,
    selectedIndex: -1,

    isRunning: false,

    settings: {
        operatorName: "",
        operatorImage: null
    },

    config: {
        soundEnabled: false,
        volume: 0.7
    }
};
