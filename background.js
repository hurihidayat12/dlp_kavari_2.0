// background.js - log storage & message handler
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === "log") {
    chrome.storage.local.get({logs: []}, (res) => {
      const logs = res.logs;
      logs.unshift({
        time: new Date().toLocaleString(),
        site: msg.site || "unknown",
        findings: msg.findings || [],
        snippet: msg.snippet || ""
      });
      chrome.storage.local.set({logs: logs.slice(0, 1000)});
    });
  }
  // return sync if needed
  return true;
});
