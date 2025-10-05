document.addEventListener("DOMContentLoaded", () => {
  const defaults = { enabled:true, rules:{ NIK:true, NPWP:true, TELEPON:true, EMAIL:true, CC:true, REKENING:true }, backendUrl:"" };
  chrome.storage.sync.get(["enabled","rules","backendUrl"], (res) => {
    const cfg = { enabled: res.enabled ?? defaults.enabled, rules: res.rules ?? defaults.rules, backendUrl: res.backendUrl ?? defaults.backendUrl };
    document.getElementById("enabled").checked = cfg.enabled;
    for(const k in cfg.rules) { const el = document.getElementById(k); if(el) el.checked = cfg.rules[k]; }
    document.getElementById("backendUrl").value = cfg.backendUrl;
  });

  document.getElementById("save").addEventListener("click", () => {
    const rules = { NIK:!!document.getElementById("NIK").checked, NPWP:!!document.getElementById("NPWP").checked,
      TELEPON:!!document.getElementById("TELEPON").checked, EMAIL:!!document.getElementById("EMAIL").checked,
      CC:!!document.getElementById("CC").checked, REKENING:!!document.getElementById("REKENING").checked };
    chrome.storage.sync.set({ enabled: !!document.getElementById("enabled").checked, rules, backendUrl: document.getElementById("backendUrl").value }, () => {
      document.getElementById("status").innerText = "✅ Pengaturan tersimpan.";
      setTimeout(()=>document.getElementById("status").innerText="", 3000);
    });
  });
});
