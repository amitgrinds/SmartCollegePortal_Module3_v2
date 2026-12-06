/* Small, dependency-free interactions for the Smart College student project. */
const portalPages = [
  { title: "Home", url: "index.html", words: "welcome quick links programs campus overview" },
  { title: "Academics", url: "academics.html", words: "courses departments faculty timetable examination calendar curriculum" },
  { title: "Admissions", url: "admissions.html", words: "application eligibility fees scholarship prospectus" },
  { title: "Notices and Events", url: "notices.html", words: "announcements circulars event calendar" },
  { title: "Student Services", url: "student-services.html", words: "support portals help desks attendance calculator" },
  { title: "Campus Life", url: "campus-life.html", words: "facilities gallery sports library hostel" },
  { title: "Placements", url: "placements.html", words: "careers recruiters training jobs" },
  { title: "About Us", url: "about.html", words: "project purpose organization research governance" },
  { title: "Contact Us", url: "contact.html", words: "enquiry address email phone" },
  { title: "Attendance calculator", url: "student-services.html#attendance-calculator", words: "classes attended target percentage calculation" },
];

function normaliseSearchText(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function searchPortal(query) {
  const terms = normaliseSearchText(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  const matches = [];
  for (const page of portalPages) {
    const title = normaliseSearchText(page.title);
    const words = normaliseSearchText(`${page.title} ${page.words}`);
    if (terms.every((term) => words.includes(term))) {
      const score = terms.reduce((total, term) => total + (title.includes(term) ? 3 : 1), 0);
      matches.push({ ...page, score });
    }
  }
  return matches.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

function setupPortalSearch() {
  const input = document.getElementById("site-search-input");
  const results = document.getElementById("site-search-results");
  if (!input || !results) return;

  results.setAttribute("role", "region");
  results.setAttribute("aria-live", "polite");
  results.setAttribute("aria-label", "Search results");

  function renderResults() {
    results.replaceChildren();
    const query = input.value.trim();
    const isOpen = query.length > 0;
    input.setAttribute("aria-expanded", String(isOpen));
    results.classList.toggle("is-visible", isOpen);
    if (!isOpen) return;

    const matches = searchPortal(query).slice(0, 8);
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "No matching pages. Try a topic such as courses, notices or attendance.";
      results.append(empty);
      return;
    }

    for (const item of matches) {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = item.url;
      const title = document.createElement("strong");
      title.textContent = item.title;
      const description = document.createElement("span");
      description.textContent = item.words;
      link.append(title, description);
      results.append(link);
    }
  }

  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", (event) => {
    const firstResult = results.querySelector("a");
    if (event.key === "ArrowDown" && firstResult) {
      event.preventDefault();
      firstResult.focus();
    } else if (event.key === "Enter" && firstResult) {
      event.preventDefault();
      firstResult.click();
    } else if (event.key === "Escape") {
      results.classList.remove("is-visible");
      input.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-search")) {
      results.classList.remove("is-visible");
      input.setAttribute("aria-expanded", "false");
    }
  });
}

function setupMobileMenu() {
  const wrapper = document.querySelector(".nav-wrapper");
  const nav = wrapper?.querySelector("nav.main-nav");
  const menu = nav?.querySelector(".nav-menu");
  if (!wrapper || !nav || !menu) return;

  wrapper.classList.add("nav-collapsible");
  menu.id = menu.id || "primary-navigation";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  toggle.textContent = "Menu";
  toggle.setAttribute("aria-controls", menu.id);
  toggle.setAttribute("aria-expanded", "false");
  nav.insertBefore(toggle, menu);

  function closeMenu() {
    menu.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("menu-open")) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-wrapper")) closeMenu();
  });
}

function calculateAttendance(total, attended, target) {
  if ([total, attended, target].some((value) => String(value).trim() === "")) {
    throw new Error("Enter a number in each field.");
  }
  const values = [total, attended, target].map(Number);
  const [classes, present, goal] = values;
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error("Enter a number in each field.");
  }
  if (!Number.isInteger(classes) || !Number.isInteger(present) || classes < 1 || present < 0 || present > classes) {
    throw new Error("Use whole class counts. Attended classes must be between zero and the total.");
  }
  if (goal <= 0 || goal > 100) {
    throw new Error("The target must be greater than 0 and no more than 100%.");
  }

  const percentage = (present / classes) * 100;
  const fraction = goal / 100;
  const required = fraction === 1
    ? (present === classes ? 0 : Infinity)
    : Math.max(0, Math.ceil((fraction * classes - present) / (1 - fraction) - 1e-9));
  const missable = Math.max(0, Math.floor(present / fraction - classes + 1e-9));
  return { percentage, goal, achieved: percentage >= goal, required, missable };
}

function setupAttendanceCalculator() {
  const form = document.getElementById("attendance-form");
  const output = document.getElementById("attendance-result");
  if (!form || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const result = calculateAttendance(
        form.elements.total.value,
        form.elements.attended.value,
        form.elements.target.value,
      );
      const recovery = Number.isFinite(result.required)
        ? `${result.required} consecutive attended class(es) are needed to reach the target.`
        : "A 100% target cannot be reached in a finite number of future classes after an absence.";
      output.classList.remove("is-error");
      output.textContent = `Current attendance: ${result.percentage.toFixed(2)}%. Target: ${result.goal}%. ${result.achieved ? "Target reached." : "Target not reached yet."} ${recovery} At most ${result.missable} future class(es) can be missed while maintaining the target.`;
    } catch (error) {
      output.classList.add("is-error");
      output.textContent = error.message;
    }
  });
}

function setupEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.hidden = true;
  form.before(status);

  const message = form.elements.message;
  const count = document.getElementById("message-count");
  function updateMessageCount() {
    if (count) count.textContent = `${message.value.length} / 500 characters`;
  }
  message.addEventListener("input", updateMessageCount);
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (field.matches("#fullname, #city_state, #message")) {
      field.setCustomValidity(field.value.trim() ? "" : "Please enter a value that is not only spaces.");
    }
    status.hidden = true;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const field of form.querySelectorAll("input, select, textarea")) {
      if (field.matches("#fullname, #city_state, #message")) {
        field.setCustomValidity(field.value.trim() ? "" : "Please enter a value that is not only spaces.");
      }
    }
    if (!form.reportValidity()) return;

    status.hidden = false;
    status.classList.remove("is-error");
    status.textContent = "Demo complete. No enquiry was sent or saved.";
    alert("This is a front-end demo. Your enquiry has not been sent or stored.");
    form.reset();
    updateMessageCount();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateAttendance, searchPortal };
}

if (typeof document !== "undefined") {
  setupPortalSearch();
  setupMobileMenu();
  setupAttendanceCalculator();
  setupEnquiryForm();
}
