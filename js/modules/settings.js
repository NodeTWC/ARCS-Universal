"use strict";

/*==================================================

    UNIVERSAL EDITION
    A.R.C.S.

    Version 3.4.0 Modular Edition

    settings.js

==================================================*/


function renderSettings() {
    DOM.operatorName.textContent = App.settings.operatorName;
    DOM.operatorInput.value = App.settings.operatorName;
}

function openSettings() {
    renderSettings();
    DOM.settingsPanel.classList.add("open");
}

function closeSettings() {
    DOM.settingsPanel.classList.remove("open");
}

function saveOperatorName() {
    const name = DOM.operatorInput.value.trim();

    if (!name) { DOM.operatorInput.focus(); return; }
    App.settings.operatorName = name.slice(0, 80);

    saveSettings();
    renderSettings();
    closeSettings();

    Terminal.auth(`Operator updated : ${App.settings.operatorName}`);
    setSystemMessage("OPERATOR UPDATED");
    Sound.play("auth");
}
