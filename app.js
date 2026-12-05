(function () {
  function detectDevice() {
    var platform =
      navigator.userAgentData && navigator.userAgentData.platform
        ? navigator.userAgentData.platform
        : "";
    var ua = navigator.userAgent || "";

    if (/android/i.test(platform) || /Android/i.test(ua)) {
      return "android";
    }

    if (
      /J2ME|MIDP|CLDC|Series40|Series60|Symbian|Nokia|SonyEricsson|Opera Mini|MAUI|Spreadtrum|MRE|KaiOS/i.test(
        ua
      )
    ) {
      return "keypad";
    }

    return "other";
  }

  function applyDetectedDevice(device) {
    var primaryBtn = document.getElementById("primary-download-btn");
    var secondaryBtn = document.getElementById("secondary-download-btn");
    var statusEl = document.getElementById("device-status");

    if (!primaryBtn || !statusEl) {
      return;
    }

    if (device === "android") {
      primaryBtn.href = "downloads/netsa.apk";
      primaryBtn.setAttribute("download", "");
      primaryBtn.textContent = "Download for Android (.apk)";

      statusEl.innerHTML = "Detected device: <strong>Android</strong>";
      statusEl.hidden = false;
      return;
    }

    if (device === "keypad") {
      primaryBtn.href = "downloads/netsa.jad";
      primaryBtn.setAttribute("download", "");
      primaryBtn.textContent = "Download for Keypad (.jad)";

      if (secondaryBtn) {
        secondaryBtn.hidden = false;
      }

      statusEl.innerHTML = "Detected device: <strong>Keypad Phone</strong>";
      statusEl.hidden = false;
      return;
    }

    primaryBtn.removeAttribute("download");
    primaryBtn.href = "#top";
    primaryBtn.addEventListener("click", function (event) {
      event.preventDefault();
      statusEl.textContent =
        "Open this page on your Android or keypad phone to download Netsa.";
      statusEl.hidden = false;
    });
  }

  applyDetectedDevice(detectDevice());
})();
