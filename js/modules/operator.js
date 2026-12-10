"use strict";
const OperatorGate = {
    open(start) {
        const dialog = document.getElementById("operatorGate");
        const form = document.getElementById("operatorGateForm");
        const input = document.getElementById("startupOperator");
        const button = document.getElementById("initializeSystem");
        const status = document.getElementById("operatorGateStatus");
        try { loadSettings(); } catch (error) { console.warn(error); }
        input.value = typeof App.settings.operatorName === "string" ? App.settings.operatorName.slice(0,80) : "";
        const refresh = () => { button.disabled = !input.value.trim(); };
        input.addEventListener("input", refresh);
        dialog.addEventListener("cancel", event => event.preventDefault());
        dialog.close(); dialog.showModal(); refresh(); input.focus();
        form.addEventListener("submit", event => {
            event.preventDefault();
            const name = input.value.trim();
            if (!name || button.disabled) return;
            App.settings.operatorName = name;
            try { saveSettings(); } catch (error) { console.warn("Settings not saved", error); }
            button.disabled = true; input.readOnly = true;
            status.textContent = "OPERATOR REGISTERED";
            setTimeout(() => {
                dialog.close();
                DOM.bootScreen.classList.remove("is-hidden");
                start();
            }, 350);
        });
    }
};
