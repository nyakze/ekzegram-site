(() => {
  "use strict";

  const doc = document.documentElement;
  doc.classList.add("js-reveal");

  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  const isRussian = document.documentElement.lang.toLowerCase().startsWith("ru");

  const downloads = {
    windows: {
      label: isRussian ? "Скачать для Windows" : "Download for Windows",
      href: "/download/windows-installer",
      icon: "#i-windows",
    },
    linux: {
      label: isRussian ? "Скачать для Linux" : "Download for Linux",
      href: "/download/linux",
      icon: "#i-linux",
    },
    "macos-arm64": {
      label: isRussian ? "Скачать для macOS" : "Download for macOS",
      href: "/download/macos-arm64",
      icon: "#i-apple",
    },
    "macos-intel": {
      label: isRussian ? "Скачать для macOS" : "Download for macOS",
      href: "/download/macos-intel",
      icon: "#i-apple",
    },
  };

  const primaryLink = document.querySelector("[data-download-primary]");
  const primaryLabel = document.querySelector("[data-download-label]");
  const primaryIcon = document.querySelector("[data-download-icon] use");
  const cards = document.querySelectorAll("[data-platform]");

  function selectPlatform(key) {
    const config = downloads[key];
    if (!config) return;

    if (primaryLink) primaryLink.setAttribute("href", config.href);
    if (primaryLabel) primaryLabel.textContent = config.label;
    if (primaryIcon) primaryIcon.setAttribute("href", config.icon);

    cards.forEach((card) => {
      card.classList.toggle("is-current", card.dataset.platform === key);
    });
  }

  function detectFromUserAgent() {
    const ua = navigator.userAgent || "";
    const platform = navigator.platform || "";

    if (/iPhone|iPad|iPod|Android/i.test(ua)) return;
    if (/Windows/i.test(ua) || /Win/i.test(platform)) {
      selectPlatform("windows");
    } else if (/Mac/i.test(ua) || /Mac/i.test(platform)) {
      selectPlatform("macos-arm64");
    } else if (/Linux|X11/i.test(ua) || /Linux/i.test(platform)) {
      selectPlatform("linux");
    }
  }

  const uaData = navigator.userAgentData;
  if (uaData && typeof uaData.getHighEntropyValues === "function") {
    uaData
      .getHighEntropyValues(["platform", "architecture"])
      .then((values) => {
        const platform = String(values.platform || uaData.platform || "").toLowerCase();
        if (platform.includes("windows")) {
          selectPlatform("windows");
        } else if (platform.includes("mac")) {
          selectPlatform(values.architecture === "x86" ? "macos-intel" : "macos-arm64");
        } else if (platform.includes("linux")) {
          selectPlatform("linux");
        }
      })
      .catch(detectFromUserAgent);
  } else {
    detectFromUserAgent();
  }
})();
