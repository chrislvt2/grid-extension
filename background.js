function enableExtension(tabId) {
    chrome.scripting.executeScript({
        target: { tabId },
        files: ["scripts/content.js"]
    });
}

function disableExtension(tabId) {
    try {
        chrome.tabs.sendMessage(tabId, {action: "disable"});
    } catch (e) {
        console.warn("No content script to receive message", e);
    }
}

function updateBadge(tabId, enabled) {
    chrome.action.setBadgeText({
        tabId,
        text: enabled ? "ON" : "OFF"
    });

    chrome.action.setBadgeBackgroundColor({
        tabId,
        color: enabled ? "#2ecc71" : "#e74c3c"
    });
}

chrome.action.onClicked.addListener(async (tab) => {
    const domain = new URL(tab.url).hostname;

    const data = await chrome.storage.local.get(domain);
    const isEnabled = data[domain] ?? false;

    const newState = !isEnabled;

    await chrome.storage.local.set({
        [domain]: newState
    });

    if (newState) {
        enableExtension(tab.id);
    } else {
        disableExtension(tab.id);
    }

    updateBadge(tab.id, newState);
});
