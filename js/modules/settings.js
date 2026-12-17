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
    OperatorPortrait.render();
}

function openSettings() {
    renderSettings();
    OperatorPortrait.beginEdit();
    DOM.settingsPanel.classList.add("open");
}

function closeSettings() {
    OperatorPortrait.cancelEdit();
    DOM.settingsPanel.classList.remove("open");
}

function saveOperatorName() {
    const name = DOM.operatorInput.value.trim();

    if (!name) { DOM.operatorInput.focus(); return; }
    if (OperatorPortrait.loading) return;
    const previous = App.settings;
    App.settings = {
        ...previous,
        operatorName: name.slice(0, 80),
        operatorImage: OperatorPortrait.draft
    };
    try {
        saveSettings();
    } catch (error) {
        App.settings = previous;
        OperatorPortrait.report("保存できませんでした。ブラウザの空き容量をご確認ください。", true);
        return;
    }
    renderSettings();
    closeSettings();

    Terminal.auth(`Operator updated : ${App.settings.operatorName}`);
    setSystemMessage("OPERATOR UPDATED");
    Sound.play("auth");
}
