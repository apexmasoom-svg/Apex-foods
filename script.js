
// Dark mode toggle
const toggleDarkMode = () => {
  document.body.classList.toggle("dark");
  
  // Save mode in localStorage
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
};

// Load saved mode on every page
window.onload = () => {
  if (localStorage.getItem("mode") === "dark") {
    document.body.classList.add("dark");
  }
};
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  // Button listener
  const toggleBtn = document.getElementById("toggleBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      // Save theme
      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  }
});
const toggleBtn = document.getElementById("toggleBtn");
const body = document.body;

// Page load hone pe check karo
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
} else {
  body.classList.remove("dark");
}

// Button click pe toggle
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

  function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    // save current mode
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("mode", "dark");
    } else {
      localStorage.setItem("mode", "light");
    }
  }

  // check saved mode on load
  window.onload = function () {
    const savedMode = localStorage.getItem("mode");
    if (savedMode) {
      document.body.classList.add(savedMode);
    } else {
      document.body.classList.add("light"); // default
    }

    // set toggle button color properly
    const btn = document.getElementById("toggleBtn");
    if (document.body.classList.contains("dark")) {
      btn.style.color = "white";
    } else {
      btn.style.color = "black";
    }
  };
