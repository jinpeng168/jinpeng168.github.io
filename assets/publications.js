/* ============================================================
 * 文件：assets/publications.js（论文页交互脚本）
 * 职责：
 *   1. 根据顶部主题按钮（t1~t6 / all）实时筛选论文，
 *      并自动隐藏没有匹配结果的年份组与分类标题；
 *   2. 更新当前显示的论文数量提示（#pub-count）；
 *   3. 处理内联 [BIB] 引用框的展开/收起与一键复制（如 2008 年中文论文）。
 * 提示：平时在 publication.html 新增论文或新年份时，无需修改本文件。
 * ============================================================ */
(function () {
  "use strict";

  // 获取页面上的核心 DOM 元素
  var buttons = document.querySelectorAll(".topic-btn");     // 所有主题筛选按钮
  var categories = document.querySelectorAll(".pub-category"); // 会议 / 期刊两大分类区块
  var countEl = document.getElementById("pub-count");        // 论文数量统计文本
  var emptyEl = document.getElementById("empty-notice");     // 无匹配结果提示

  /**
   * 按选中的主题代号刷新所有论文、年份分组与分类的显示/隐藏状态
   * @param {string} activeTopic - 主题代号（"all" 表示显示全部）
   */
  function updateVisibility(activeTopic) {
    var visibleTotal = 0;

    // 逐个分类（Conference Proceedings / Journal Articles）检查
    categories.forEach(function (category) {
      var yearGroups = category.querySelectorAll(".pub-year-group");
      var categoryVisible = 0;

      // 逐个年份分组检查
      yearGroups.forEach(function (group) {
        var items = group.querySelectorAll(".pub-list > li");
        var groupVisible = 0;

        // 逐篇论文检查 data-topics 属性是否包含当前主题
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

        // 如果该年份下没有匹配论文，自动隐藏整个年份标题
        group.classList.toggle("is-hidden", groupVisible === 0);
      });

      // 如果该分类下没有任何匹配论文，自动隐藏整个分类标题
      category.classList.toggle("is-hidden", categoryVisible === 0);
    });

    // 更新顶部论文计数提示
    if (countEl) {
      if (activeTopic === "all") {
        countEl.textContent = "Showing all " + visibleTotal + " selected publications.";
      } else {
        countEl.textContent = "Showing " + visibleTotal + " matching publications.";
      }
    }

    // 若全部被筛掉，则显示空结果提示
    if (emptyEl) {
      emptyEl.classList.toggle("is-hidden", visibleTotal > 0);
    }
  }

  // 给每个主题筛选按钮绑定点击事件：切换高亮状态并刷新列表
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

  // 全局点击代理：处理内联 [BIB] 展开/收起按钮与 Copy 复制按钮
  document.addEventListener("click", function (event) {
    // 情况 1：点击了原地展开的 [BIB] 按钮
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

    // 情况 2：点击了引用框右上角的 Copy 按钮
    var copyBtn = event.target.closest(".bib-copy-btn");
    if (copyBtn) {
      var codeEl = copyBtn.parentElement ? copyBtn.parentElement.querySelector("code") : null;
      if (!codeEl) return;

      var text = codeEl.textContent || "";
      // 优先使用现代 Clipboard API，不支持或本地 file:// 受限时回退到 fallbackCopy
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

  /**
   * 兼容旧浏览器或本地双击（file://）打开时的剪贴板复制回退方案
   */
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

  /**
   * 将复制按钮文字短暂切换为 "Copied!"，1.5 秒后恢复原状
   */
  function flashCopied(btn) {
    var original = btn.getAttribute("data-label") || "Copy";
    btn.textContent = "Copied!";
    window.setTimeout(function () {
      btn.textContent = original;
    }, 1500);
  }

  // 页面首次加载时初始化统计数字（默认显示全部论文）
  if (categories.length > 0) {
    updateVisibility("all");
  }
})();
