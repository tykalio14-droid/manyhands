/* MANYHANDS — shared site behavior (vanilla JS, no build step) */

async function loadPartial(url, mountId) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  try {
    const res = await fetch(url);
    mount.innerHTML = await res.text();
  } catch (e) {
    console.error("Could not load partial", url, e);
  }
}

function setActiveNav() {
  const path = document.body.getAttribute("data-page");
  if (!path) return;
  document.querySelectorAll("[data-path]").forEach((a) => {
    if (a.getAttribute("data-path") === path) a.classList.add("active");
  });
}

function wireMobileMenu() {
  const burger = document.getElementById("navBurger");
  const menu = document.getElementById("mobileMenu");
  if (!burger || !menu) return;
  burger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => menu.classList.remove("open"))
  );
}

/* Count-up numbers: <span class="count-up" data-target="5000000000" data-prefix="$" data-compact>…</span> */
function initCountUps() {
  const els = document.querySelectorAll(".count-up");
  if (!els.length) return;
  const animate = (el) => {
    const target = parseFloat(el.getAttribute("data-target"));
    const compact = el.hasAttribute("data-compact");
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + (compact ? fmtMoney(val, { compact: true }).replace("$", "") : Math.round(val).toLocaleString("en-US")) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  els.forEach((el) => io.observe(el));
}

/* Progress bars: <div class="progress"><div class="progress-fill" data-percent="62"></div></div> */
function initProgressBars() {
  document.querySelectorAll(".progress-fill").forEach((el) => {
    const p = el.getAttribute("data-percent") || 0;
    requestAnimationFrame(() => {
      setTimeout(() => (el.style.width = p + "%"), 60);
    });
  });
}

/* Filter chips: groups with [data-chip-group], items [data-chip], targets [data-filter-item] with data-category */
function initChipFilters() {
  document.querySelectorAll("[data-chip-group]").forEach((group) => {
    const chips = group.querySelectorAll(".chip");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const cat = chip.getAttribute("data-chip");
        document.querySelectorAll("[data-filter-item]").forEach((item) => {
          const match = cat === "all" || item.getAttribute("data-category") === cat;
          item.style.display = match ? "" : "none";
        });
      });
    });
  });
}

/* Radio cards get a .selected class to style the border/bg */
function initRadioCards() {
  document.querySelectorAll(".radio-card input[type=radio], .radio-card input[type=checkbox]").forEach((input) => {
    const sync = () => {
      const name = input.name;
      document.querySelectorAll(`.radio-card input[name="${name}"]`).forEach((i) => {
        i.closest(".radio-card").classList.toggle("selected", i.checked);
      });
    };
    input.addEventListener("change", sync);
    sync();
  });
}

/* Amount picker: buttons with data-amount feed a hidden input + custom field */
function initAmountPicker() {
  const grid = document.getElementById("amountGrid");
  if (!grid) return;
  const customInput = document.getElementById("customAmount");
  const display = document.querySelectorAll("[data-amount-display]");
  const feeNote = document.getElementById("feeNote");
  let current = parseFloat(grid.querySelector(".amount-btn.selected")?.dataset.amount || 50);

  function render() {
    const fee = Math.round((current * 0.029 + 0.3) * 100) / 100;
    display.forEach((el) => (el.textContent = fmtMoney(current + fee)));
    if (feeNote) feeNote.textContent = `${fmtMoney(current)} donation + ${fmtMoney(fee)} processing fee`;
    const rowDonation = document.getElementById("rowDonation");
    const rowFee = document.getElementById("rowFee");
    const rowTotal = document.getElementById("rowTotal");
    if (rowDonation) rowDonation.textContent = fmtMoney(current);
    if (rowFee) rowFee.textContent = fmtMoney(fee);
    if (rowTotal) rowTotal.textContent = fmtMoney(current + fee);
  }

  grid.querySelectorAll(".amount-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      grid.querySelectorAll(".amount-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      current = parseFloat(btn.dataset.amount);
      if (customInput) customInput.value = "";
      render();
    });
  });
  if (customInput) {
    customInput.addEventListener("input", () => {
      if (customInput.value) {
        grid.querySelectorAll(".amount-btn").forEach((b) => b.classList.remove("selected"));
        current = parseFloat(customInput.value) || 0;
        render();
      }
    });
  }
  render();
}

/* Multi-step wizard */
function initWizard() {
  const panels = document.querySelectorAll("[data-wz-panel]");
  const steps = document.querySelectorAll(".wz-step");
  if (!panels.length) return;
  let idx = 0;

  function show(i) {
    panels.forEach((p, n) => (p.hidden = n !== i));
    steps.forEach((s, n) => {
      s.classList.toggle("active", n === i);
      s.classList.toggle("done", n < i);
    });
    window.scrollTo({ top: document.querySelector(".wizard-shell")?.offsetTop - 100 || 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-wz-next]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (idx < panels.length - 1) {
        idx++;
        show(idx);
      }
    })
  );
  document.querySelectorAll("[data-wz-back]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (idx > 0) {
        idx--;
        show(idx);
      }
    })
  );
  document.querySelectorAll("[data-wz-submit]").forEach((btn) =>
    btn.addEventListener("click", () => {
      idx = panels.length - 1;
      show(idx);
    })
  );
  show(0);
}

/* Simulated checkout — fake async "payment" with a spinner then a success state */
function initSimCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("[type=submit]");
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Processing…";
    setTimeout(() => {
      document.getElementById("checkoutStep").hidden = true;
      document.getElementById("checkoutSuccess").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      btn.disabled = false;
      btn.textContent = original;
    }, 1100);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPartial("/partials/navbar.html", "site-header");
  await loadPartial("/partials/footer.html", "site-footer");
  setActiveNav();
  wireMobileMenu();
  initCountUps();
  initProgressBars();
  initChipFilters();
  initRadioCards();
  initAmountPicker();
  initWizard();
  initSimCheckout();
});
