if (!window.__RED_GRID_DEFINED__) {
    window.__RED_GRID_DEFINED__ = true;

    const OVERLAY_ID = "__red_grid_overlay__";

    function createOverlay() {
        // Если уже существует — не создаём повторно
        if (document.getElementById(OVERLAY_ID)) return;

        const overlay = document.createElement("div");
        overlay.id = OVERLAY_ID;

        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100vw";
        overlay.style.height = "100vh";
        overlay.style.pointerEvents = "none";
        overlay.style.zIndex = "999999";

        overlay.style.display = "grid";
        overlay.style.gridTemplateColumns = "repeat(12, 1fr)";
        overlay.style.gap = "16px";

        // создаём 12 колонок
        for (let i = 0; i < 12; i++) {
            const col = document.createElement("div");
            col.style.background = "rgba(255, 0, 0, 0.15)";
            overlay.appendChild(col);
        }

        document.body.appendChild(overlay);
    }

    function removeOverlay() {
        const existing = document.getElementById(OVERLAY_ID);
        if (existing) {
            existing.remove();
        }
        // сбрасываем флаг, чтобы можно было подключить снова
        window.__RED_GRID_DEFINED__ = false;
    }

    createOverlay();

    chrome.runtime.onMessage.addListener((msg) => {
        if (msg.action === "disable") {
            removeOverlay();
        }
    });
}

function createToggleButton() {
    const btn = document.createElement("button");
    btn.innerText = "⚙️";
    btn.style.position = "fixed";
    btn.style.top = "10px";
    btn.style.right = "10px";
    btn.style.zIndex = "1000000";
    btn.style.width = "40px";
    btn.style.height = "40px";
    btn.style.borderRadius = "5px";
    btn.style.border = "none";
    btn.style.cursor = "pointer";
    btn.style.background = "#f0f0f0";

    document.body.appendChild(btn);
}

createToggleButton();
