"use strict";

/* Theme toggle: respects prefers-color-scheme until the visitor picks a side. */
(function initTheme() {
  var toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  var label = toggle.querySelector(".theme-toggle-label");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    var chosen = document.documentElement.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return media.matches ? "dark" : "light";
  }

  function render() {
    var theme = currentTheme();
    var next = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
    if (label) label.textContent = next === "dark" ? "Dark" : "Light";
  }

  toggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) { /* storage unavailable; theme still applies for this visit */ }
    render();
  });

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", render);
  }
  render();
})();

/* Footer year. */
(function initYear() {
  var el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
})();

/*
 * Projects: rendered from projects.json so adding a project is one data edit.
 * Schema per project (see README.md):
 *   {
 *     "id": "kebab-case-slug",            // required, unique
 *     "title": "Project name",            // required
 *     "summary": "One or two sentences.", // required
 *     "tech": ["dbt", "Python"],          // optional array of strings
 *     "highlights": ["What it does"],     // optional array of strings
 *     "links": {                          // optional; only include real URLs
 *       "repo": "https://github.com/charanvmus/<repo>",
 *       "demo": "https://...",
 *       "writeup": "https://..."
 *     }
 *   }
 * All text is inserted with textContent, never innerHTML.
 */
(function initProjects() {
  var list = document.getElementById("projects-list");
  var empty = document.getElementById("projects-empty");
  if (!list || !empty) return;

  function showEmpty() {
    list.textContent = "";
    empty.hidden = false;
  }

  function isHttpUrl(value) {
    if (typeof value !== "string") return false;
    try {
      var url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch (e) {
      return false;
    }
  }

  function textElement(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    return el;
  }

  function stringArray(value) {
    if (!Array.isArray(value)) return [];
    return value.filter(function (item) {
      return typeof item === "string" && item.trim() !== "";
    });
  }

  function renderProject(project) {
    var card = document.createElement("article");
    card.className = "card project-card";
    if (typeof project.id === "string" && project.id.trim() !== "") {
      card.id = "project-" + project.id.trim();
    }

    card.appendChild(textElement("h3", "", project.title));
    card.appendChild(textElement("p", "project-summary", project.summary));

    var tech = stringArray(project.tech);
    if (tech.length > 0) {
      var tags = document.createElement("ul");
      tags.className = "tag-list";
      tags.setAttribute("aria-label", "Technologies used");
      tech.forEach(function (item) {
        tags.appendChild(textElement("li", "", item));
      });
      card.appendChild(tags);
    }

    var highlights = stringArray(project.highlights);
    if (highlights.length > 0) {
      var bullets = document.createElement("ul");
      bullets.className = "project-highlights";
      highlights.forEach(function (item) {
        bullets.appendChild(textElement("li", "", item));
      });
      card.appendChild(bullets);
    }

    var links = project.links && typeof project.links === "object" ? project.links : {};
    var linkDefs = [
      ["repo", "View code"],
      ["demo", "Live demo"],
      ["writeup", "Write-up"]
    ].filter(function (def) {
      return isHttpUrl(links[def[0]]);
    });

    if (linkDefs.length > 0) {
      var linkList = document.createElement("ul");
      linkList.className = "project-links";
      linkDefs.forEach(function (def) {
        var item = document.createElement("li");
        var anchor = document.createElement("a");
        anchor.href = links[def[0]];
        anchor.rel = "noopener noreferrer";
        anchor.textContent = def[1];
        item.appendChild(anchor);
        linkList.appendChild(item);
      });
      card.appendChild(linkList);
    }

    return card;
  }

  fetch("projects.json", { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("projects.json: HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      var projects = Array.isArray(data)
        ? data.filter(function (project) {
            return (
              project &&
              typeof project.title === "string" &&
              project.title.trim() !== "" &&
              typeof project.summary === "string" &&
              project.summary.trim() !== ""
            );
          })
        : [];

      if (projects.length === 0) {
        showEmpty();
        return;
      }

      list.textContent = "";
      projects.forEach(function (project) {
        list.appendChild(renderProject(project));
      });
      empty.hidden = true;
    })
    .catch(function () {
      // Missing or invalid data should never break the page; show the empty state.
      showEmpty();
    });
})();
