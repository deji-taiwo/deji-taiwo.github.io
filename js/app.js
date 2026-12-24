(function () {
    var btn = document.getElementById("menuBtn");
    var panel = document.getElementById("mobileNav");
    if (!btn || !panel) return;
    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) { panel.hidden = false; requestAnimationFrame(function(){ panel.classList.add("open"); }); }
      else { panel.classList.remove("open"); panel.hidden = true; }
    }
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false); btn.focus();
      }
    });
  })();
  (function () {
    var phrases = [
      "user research & journey mapping",
      "PRDs, roadmaps & prioritization",
      "backlog ownership & acceptance criteria",
      "UX/UI & prototyping",
      "React & TypeScript build fluency"
    ];
    var el = document.getElementById("rotator");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pi = 0, ci = phrases[0].length, deleting = false;
    function tick() {
      var word = phrases[pi];
      if (!deleting) {
        ci++;
        el.textContent = word.slice(0, ci);
        if (ci >= word.length) { deleting = true; setTimeout(tick, 2200); return; }
        setTimeout(tick, 55);
      } else {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 350); return; }
        setTimeout(tick, 28);
      }
    }
    setTimeout(function () { deleting = true; tick(); }, 2400);
  })();
  (function () {
    var root = document.documentElement;
    function current() {
      return root.dataset.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }
    function render() {
      var next = current() === "dark" ? "Light" : "Dark";
      document.querySelectorAll("[data-theme-label]").forEach(function (el) { el.textContent = next; });
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = current() === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try { localStorage.setItem("theme", next); } catch (e) {}
        render();
      });
    });
    render();
  })();
