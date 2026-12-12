// GRASS website behaviors (vanilla JS, no jQuery).
// Bundled with contributor_ad.js into bundle.js and loaded at the end of <body>,
// so the DOM above is already parsed when this runs.
(() => {
    "use strict";

    // Wrap the last word of the brand text in a styled span.
    document.querySelectorAll(".navbar-brand span").forEach((el) => {
        var words = el.textContent.trim().split(" ");
        var last = words.pop();
        if (last === undefined) return;
        el.textContent = "";
        if (words.length > 0) {
            el.appendChild(document.createTextNode(words.join(" ") + " "));
            const span = document.createElement("span");
            span.className = "gis";
            span.textContent = last;
            el.appendChild(span);
        } else {
            el.appendChild(document.createTextNode(last));
        }
    });

    // Match the hero offset to the actual fixed-header height.
    function adjustHeroOffset() {
        var header = document.querySelector(".fixed-top");
        if (!header) return;
        var headerHeight = header.offsetHeight;
        if (!headerHeight) return;
        document.querySelectorAll(".mt-95").forEach((el) => {
            el.style.marginTop = headerHeight + "px";
        });
    }
    adjustHeroOffset();
    window.addEventListener("resize", adjustHeroOffset);

    // Tag internal vs external links; open external links in a new tab.
    document.querySelectorAll("a").forEach((a) => {
        if (location.hostname === a.hostname || !a.hostname.length) {
            a.classList.add("int");
        } else {
            a.classList.add("ext");
            a.setAttribute("target", "_blank");
            a.setAttribute("title", a.textContent);
        }
    });

    // Apply background images declared via data-background.
    document.querySelectorAll("[data-background]").forEach((el) => {
        el.style.backgroundImage =
            "url(" + el.getAttribute("data-background") + ")";
    });

    // Gallery "View more"/"View less" toggle for items beyond the sixth.
    document.querySelectorAll(".gallery-toggler").forEach((toggler) => {
        toggler.addEventListener("click", (e) => {
            e.preventDefault();
            var gallery = toggler.parentNode.querySelector(".gallery");
            if (gallery) {
                gallery
                    .querySelectorAll("div:nth-child(n+7)")
                    .forEach((item) => {
                        var hidden =
                            item.style.display === "none" ||
                            getComputedStyle(item).display === "none";
                        item.style.display = hidden ? "" : "none";
                    });
            }
            toggler.textContent =
                toggler.textContent.trim() === "View more"
                    ? "View less"
                    : "View more";
        });
    });

    // Download page: detect the OS and select the matching tab (Bootstrap 5 Tab API).
    var downloadTab = document.getElementById("downloadTab");
    if (downloadTab) {
        const osMap = {
            Windows: {
                text: "Download for Windows",
                os: "windows",
                hash: "#windows",
            },
            macOS: { text: "Download for macOS", os: "mac", hash: "#mac" },
            Linux: { text: "Download for Linux", os: "linux", hash: "#linux" },
            Docker: { text: "Docker Container", os: "docker", hash: "#docker" },
            Conda: { text: "Conda package", os: "conda", hash: "#conda" },
            "Source Code": {
                text: "Source Code",
                os: "source",
                hash: "#source",
            },
        };

        // Optional OS-specific download button (absent today; updated if present).
        function updateDownloadButton(os) {
            var button = document.querySelector(".grass-os-download-button");
            if (!button) return;
            var cfg = osMap[os];
            button.textContent = cfg ? cfg.text : "Download";
            button.dataset.os = cfg ? cfg.os : "unknown";
        }

        function detectOS() {
            var ua = window.navigator.userAgent;
            if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
            if (ua.indexOf("Win") !== -1) return "Windows";
            if (ua.indexOf("Mac") !== -1) return "macOS";
            if (ua.indexOf("Android") !== -1) return "Android";
            if (ua.indexOf("Linux") !== -1) return "Linux";
            return "Unknown OS";
        }

        const tabs = [
            ...downloadTab.querySelectorAll('a[data-bs-toggle="tab"]'),
        ];

        function getSectionTarget() {
            const hash = window.location.hash.slice(1);
            if (!hash) return null;
            try {
                return document.getElementById(decodeURIComponent(hash));
            } catch {
                return null;
            }
        }

        // Keep a section fragment when opening its containing tab.
        tabs.forEach((tabLink) => {
            tabLink.addEventListener("shown.bs.tab", () => {
                const os = tabLink.textContent.trim();
                updateDownloadButton(os);
                const section = getSectionTarget();
                if (
                    section?.closest(".tab-pane")?.id ===
                        tabLink.getAttribute("aria-controls") &&
                    !section.classList.contains("tab-pane")
                ) {
                    section.scrollIntoView();
                } else if (
                    window.location.pathname === "/download/" &&
                    osMap[os]
                ) {
                    history.replaceState(null, null, osMap[os].hash);
                }
            });
        });

        function selectTabFromHash() {
            const hash = window.location.hash;
            const section = getSectionTarget();
            const pane = section?.closest(".tab-pane");
            const os = detectOS();
            const tab =
                tabs.find((link) => link.getAttribute("href") === hash) ||
                tabs.find(
                    (link) =>
                        pane && link.getAttribute("aria-controls") === pane.id,
                ) ||
                tabs.find(
                    (link) => link.getAttribute("href") === osMap[os]?.hash,
                );

            if (tab && window.bootstrap) {
                if (
                    tab.classList.contains("active") &&
                    section &&
                    section !== pane &&
                    pane
                ) {
                    section.scrollIntoView();
                } else {
                    bootstrap.Tab.getOrCreateInstance(tab).show();
                }
            }
            updateDownloadButton(tab ? tab.textContent.trim() : os);
        }
        selectTabFromHash();
        // Also react to in-page hash changes (e.g. links from other pages
        // opened while this page is already loaded, or back/forward).
        window.addEventListener("hashchange", selectTabFromHash);
    }
})();
