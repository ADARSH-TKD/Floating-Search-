async function trigger(tab) {
  if (!tab || !tab.id) {
    [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  }
  if (!tab || !tab.id) return;
  try {
    await chrome.tabs.sendMessage(tab.id, { type: "NEW_NOTE" });
  } catch (e) {
    // Content script not present (tab opened before install). Inject it and retry.
    try {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
      await chrome.tabs.sendMessage(tab.id, { type: "NEW_NOTE" });
    } catch (err) {
      console.warn("Float Search Notes can't run on this page (e.g. chrome:// or Web Store).", err);
    }
  }
}

chrome.commands.onCommand.addListener((command, tab) => {
  if (command === "new-note") trigger(tab);
});
chrome.action.onClicked.addListener(trigger);
