/* Topic filtering and BibTeX toggle for publication.html */
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".topic-btn");
  var categories = document.querySelectorAll(".pub-category");
  var countEl = document.getElementById("pub-count");
  var emptyEl = document.getElementById("empty-notice");

  function updateVisibility(activeTopic) {
    var visibleTotal = 0;

    categories.forEach(function (category) {
      var yearGroups = category.querySelectorAll(".pub-year-group");
      var categoryVisible = 0;

      yearGroups.forEach(function (group) {
        var items = group.querySelectorAll(".pub-list > li");
        var groupVisible = 0;

        items.forEach(function (item) {
          var topicsAttr = item.getAttribute("data-topics") || "";
          var topics = topicsAttr.trim() ? topicsAttr.trim().split(/\s+/) : [];
          var matched = activeTopic === "all" || topics.indexOf(activeTopic) !== -1;

          item.classList.toggle("is-hidden", !matched);
          if (matched) {
            groupVisible += 1;
            categoryVisible += 1;
            visibleTotal += 1;
          }
        });

        group.classList.toggle("is-hidden", groupVisible === 0);
      });

      category.classList.toggle("is-hidden", categoryVisible === 0);
    });

    if (countEl) {
      if (activeTopic === "all") {
        countEl.textContent = "Showing all " + visibleTotal + " selected publications.";
      } else {
        countEl.textContent = "Showing " + visibleTotal + " matching publications.";
      }
    }

    if (emptyEl) {
      emptyEl.classList.toggle("is-hidden", visibleTotal > 0);
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var topic = btn.getAttribute("data-topic") || "all";

      buttons.forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });

      updateVisibility(topic);
    });
  });

  // Toggle inline BibTeX panels and copy button
  document.addEventListener("click", function (event) {
    var toggle = event.target.closest(".bib-toggle");
    if (toggle) {
      var targetId = toggle.getAttribute("aria-controls");
      var box = targetId ? document.getElementById(targetId) : null;
      if (box) {
        var isOpen = box.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }
      return;
    }

    var copyBtn = event.target.closest(".bib-copy-btn");
    if (copyBtn) {
      var codeEl = copyBtn.parentElement ? copyBtn.parentElement.querySelector("code") : null;
      if (!codeEl) return;

      var text = codeEl.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flashCopied(copyBtn);
        }).catch(function () {
          fallbackCopy(text, copyBtn);
        });
      } else {
        fallbackCopy(text, copyBtn);
      }
    }
  });

  function fallbackCopy(text, btn) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      flashCopied(btn);
    } catch (e) {
      btn.textContent = "Failed";
    }
    document.body.removeChild(area);
  }

  function flashCopied(btn) {
    var original = btn.getAttribute("data-label") || "Copy";
    btn.textContent = "Copied!";
    window.setTimeout(function () {
      btn.textContent = original;
    }, 1500);
  }

  if (categories.length > 0) {
    updateVisibility("all");
  }
})();
