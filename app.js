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

  var splitEl = document.getElementById("download-split");
  var primaryBtn = document.getElementById("primary-download-btn");
  var toggleBtn = document.getElementById("device-menu-toggle");
  var menuEl = document.getElementById("device-menu");
  var statusEl = document.getElementById("device-status");

  if (!splitEl || !primaryBtn || !toggleBtn || !menuEl || !statusEl) {
    return;
  }

  var menuItems = menuEl.querySelectorAll(".dropdown-item");
  var detected = detectDevice();
  var hasSelection = detected !== "other";

  function setMenuOpen(isOpen) {
    menuEl.hidden = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  function selectOption(deviceKey) {
    for (var i = 0; i < menuItems.length; i++) {
      var item = menuItems[i];
      var match = item.getAttribute("data-device") === deviceKey;
      if (match) {
        primaryBtn.href = item.getAttribute("href");
        primaryBtn.setAttribute("download", "");
        primaryBtn.textContent = item.getAttribute("data-label");
        item.setAttribute("aria-current", "true");
        hasSelection = true;
      } else {
        item.removeAttribute("aria-current");
      }
    }
  }

  if (detected === "android") {
    selectOption("android");
    statusEl.innerHTML = "Detected device: <strong>Android</strong>";
    statusEl.hidden = false;
  } else if (detected === "keypad") {
    selectOption("keypad");
    statusEl.innerHTML = "Detected device: <strong>Keypad Phone</strong>";
    statusEl.hidden = false;
  } else {
    primaryBtn.addEventListener("click", function (event) {
      if (!hasSelection) {
        event.preventDefault();
        setMenuOpen(menuEl.hidden);
      }
    });
  }

  toggleBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    setMenuOpen(menuEl.hidden);
  });

  for (var i = 0; i < menuItems.length; i++) {
    menuItems[i].addEventListener("click", function () {
      var deviceKey = this.getAttribute("data-device");
      selectOption(deviceKey);
      statusEl.hidden = true;
      setMenuOpen(false);
    });
  }

  document.addEventListener("click", function (event) {
    if (!splitEl.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
})();
