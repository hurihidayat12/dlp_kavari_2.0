document.getElementById("openLogs").addEventListener("click", ()=> chrome.tabs.create({url: chrome.runtime.getURL("log.html")}));
document.getElementById("openOptions").addEventListener("click", ()=> chrome.runtime.openOptionsPage());
