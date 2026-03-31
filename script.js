/* ════════════════════════════════════════════════
   MAIN SCRIPT - ACCESSIBILITY & INTERACTIONS
════════════════════════════════════════════════ */

// Default values
const DEFAULT_FONT_SIZE = 100;
const DEFAULT_SPACING = 1.6;
let currentFontSize = localStorage.getItem("fontSize") || DEFAULT_FONT_SIZE;
let currentSpacing = localStorage.getItem("spacing") || DEFAULT_SPACING;

// ════════════════════════════════════════════════
// SIDEBAR MODULE TOGGLE
// ════════════════════════════════════════════════
function toggleModule(button) {
  const module = button.closest(".sidebar-module");
  module.classList.toggle("collapsed");
}

// ════════════════════════════════════════════════
// FONT SIZE MANAGEMENT
// ════════════════════════════════════════════════
function increaseFontSize() {
  currentFontSize = Math.min(parseInt(currentFontSize) + 10, 150);
  applyFontSize();
}

function decreaseFontSize() {
  currentFontSize = Math.max(parseInt(currentFontSize) - 10, 70);
  applyFontSize();
}

function applyFontSize() {
  document.documentElement.style.fontSize = (16 * currentFontSize / 100) + "px";
  document.getElementById("fontSizeValue").textContent = currentFontSize + "%";
  localStorage.setItem("fontSize", currentFontSize);
}

// ════════════════════════════════════════════════
// FONT FAMILY MANAGEMENT
// ════════════════════════════════════════════════
function changeFontFamily(font) {
  const body = document.body;
  body.classList.remove("font-dyslexia", "font-sans", "font-serif");
  
  if (font !== "default") {
    body.classList.add("font-" + font);
  }
  
  localStorage.setItem("fontFamily", font);
}

// Custom dropdown toggle
function toggleFontFamilyDropdown() {
  const dropdown = document.getElementById("fontFamilyDropdown");
  const toggle = document.querySelector(".select-toggle");
  const module = document.querySelector(".sidebar-module");
  
  dropdown.classList.toggle("active");
  toggle.classList.toggle("active");
  module.classList.toggle("dropdown-active");
}

// Select font from dropdown
function selectFont(fontValue, fontLabel) {
  changeFontFamily(fontValue);
  
  // Update label
  document.getElementById("fontFamilyLabel").textContent = fontLabel;
  
  // Update active state
  const options = document.querySelectorAll(".select-option");
  options.forEach(opt => opt.classList.remove("active"));
  event.target.classList.add("active");
  
  // Close dropdown
  const dropdown = document.getElementById("fontFamilyDropdown");
  const toggle = document.querySelector(".select-toggle");
  const module = document.querySelector(".sidebar-module");
  
  dropdown.classList.remove("active");
  toggle.classList.remove("active");
  module.classList.remove("dropdown-active");
}

// Close dropdown when clicking outside
document.addEventListener("click", function(event) {
  const customSelect = document.getElementById("fontFamilySelect");
  if (customSelect && !customSelect.contains(event.target)) {
    const dropdown = document.getElementById("fontFamilyDropdown");
    const toggle = document.querySelector(".select-toggle");
    const module = document.querySelector(".sidebar-module");
    
    dropdown.classList.remove("active");
    toggle.classList.remove("active");
    module.classList.remove("dropdown-active");
  }
});

// ════════════════════════════════════════════════
// DARK MODE
// ════════════════════════════════════════════════
function toggleDarkMode(enabled) {
  const body = document.body;
  
  if (enabled) {
    body.classList.add("dark-mode");
  } else {
    body.classList.remove("dark-mode");
  }
  
  localStorage.setItem("darkMode", enabled);
}

// ════════════════════════════════════════════════
// FALC MODE (Easy to Read and Understand)
// ════════════════════════════════════════════════
function toggleFALC(enabled) {
  const body = document.body;
  
  if (enabled) {
    body.classList.add("falc-mode");
  } else {
    body.classList.remove("falc-mode");
  }
  
  localStorage.setItem("falcMode", enabled);
  
  // Re-apply translations with or without FALC overlay
  if (typeof changeLanguage === 'function') {
    changeLanguage(currentLanguage);
  }
}

// ════════════════════════════════════════════════
// READING RULER
// ════════════════════════════════════════════════
function toggleReadingRuler(enabled) {
  const ruler = document.getElementById("readingRuler");
  
  if (enabled) {
    ruler.classList.add("active");
    document.addEventListener("mousemove", updateRulerPosition);
  } else {
    ruler.classList.remove("active");
    document.removeEventListener("mousemove", updateRulerPosition);
  }
  
  localStorage.setItem("readingRuler", enabled);
}

function updateRulerPosition(e) {
  const ruler = document.getElementById("readingRuler");
  if (ruler.classList.contains("active")) {
    ruler.style.top = e.clientY + "px";
  }
}

// ════════════════════════════════════════════════
// LINE SPACING MANAGEMENT
// ════════════════════════════════════════════════
function increaseSpacing() {
  currentSpacing = Math.min(parseFloat(currentSpacing) + 0.2, 2.4);
  applySpacing();
}

function decreaseSpacing() {
  currentSpacing = Math.max(parseFloat(currentSpacing) - 0.2, 1.2);
  applySpacing();
}

function applySpacing() {
  // Apply to body for global effect on all text content
  document.body.style.lineHeight = currentSpacing;
  
  // Also apply to all text containers for consistency
  const textContainers = document.querySelectorAll(".main-content, .advice-container, .section-content, .advice-text, p, li, span, h1, h2, h3, h4, h5, h6");
  textContainers.forEach(container => {
    container.style.lineHeight = currentSpacing;
  });
  
  const spacingValue = document.getElementById("spacingValue");
  if (spacingValue) {
    if (currentSpacing === 1.6) {
      spacingValue.textContent = "Normal";
    } else if (currentSpacing < 1.6) {
      spacingValue.textContent = "Réduit";
    } else {
      spacingValue.textContent = "Augmenté";
    }
  }
  
  localStorage.setItem("spacing", currentSpacing);
}

// ════════════════════════════════════════════════
// RESET ALL ACCESSIBILITY OPTIONS
// ════════════════════════════════════════════════
function resetAccessibility() {
  // Reset font size
  currentFontSize = DEFAULT_FONT_SIZE;
  applyFontSize();
  
  // Reset spacing
  currentSpacing = DEFAULT_SPACING;
  applySpacing();
  
  // Reset font family
  changeFontFamily("default");
  const fontFamilyLabel = document.getElementById("fontFamilyLabel");
  if (fontFamilyLabel) {
    fontFamilyLabel.textContent = "Défaut";
  }
  
  // Reset active state on dropdown options
  const options = document.querySelectorAll(".select-option");
  options.forEach((opt, idx) => {
    if (idx === 0) {
      opt.classList.add("active");
    } else {
      opt.classList.remove("active");
    }
  });
  
  // Reset all classes and checkboxes
  document.body.classList.remove("dark-mode", "falc-mode", "font-dyslexia", "font-sans", "font-serif");
  document.getElementById("readingRuler").classList.remove("active");
  document.removeEventListener("mousemove", updateRulerPosition);
  
  // Reset all checkboxes
  document.querySelectorAll("input[type='checkbox']").forEach(checkbox => {
    checkbox.checked = false;
  });
  
  // Reset select elements
  document.querySelectorAll("select[onchange*='Font']").forEach(select => {
    select.value = "default";
  });
  
  // Clear localStorage
  localStorage.removeItem("fontSize");
  localStorage.removeItem("spacing");
  localStorage.removeItem("darkMode");
  localStorage.removeItem("fontFamily");
  localStorage.removeItem("falcMode");
  localStorage.removeItem("fontFamily");
  localStorage.removeItem("readingRuler");

  // Re-apply translations without FALC overlay
  if (typeof changeLanguage === 'function') {
    changeLanguage(currentLanguage);
  }
}

// ════════════════════════════════════════════════
// RESTORE SAVED PREFERENCES ON PAGE LOAD
// ════════════════════════════════════════════════
function restorePreferences() {
  // Restore font size
  if (localStorage.getItem("fontSize")) {
    currentFontSize = localStorage.getItem("fontSize");
    applyFontSize();
  }
  
  // Restore spacing
  if (localStorage.getItem("spacing")) {
    currentSpacing = localStorage.getItem("spacing");
    applySpacing();
  }
  
  // Restore dark mode
  const darkMode = localStorage.getItem("darkMode") === "true";
  if (darkMode) {
    document.body.classList.add("dark-mode");
    const checkbox = document.querySelector("input[type='checkbox'][onchange*='toggleDarkMode']");
    if (checkbox) checkbox.checked = true;
  }
  
  // Restore FALC mode
  const falcMode = localStorage.getItem("falcMode") === "true";
  if (falcMode) {
    document.body.classList.add("falc-mode");
    const checkbox = document.querySelector("input[type='checkbox'][onchange*='toggleFALC']");
    if (checkbox) checkbox.checked = true;
    // Re-apply translations so FALC text overlays are used
    if (typeof changeLanguage === 'function') {
      changeLanguage(currentLanguage);
    }
  }
  
  // Restore font family
  const fontFamily = localStorage.getItem("fontFamily") || "default";
  
  // Apply font family changes
  if (fontFamily !== "default") {
    document.body.classList.add("font-" + fontFamily);
  }
  
  // Update custom dropdown label and active state
  const fontFamilyLabel = document.getElementById("fontFamilyLabel");
  if (fontFamilyLabel) {
    const fontLabels = {
      "default": "Défaut",
      "dyslexia": "Dyslexie",
      "sans-serif": "Sans-serif",
      "serif": "Serif"
    };
    fontFamilyLabel.textContent = fontLabels[fontFamily] || "Défaut";
  }
  
  // Mark active option in dropdown
  const options = document.querySelectorAll(".select-option");
  options.forEach((opt, idx) => {
    const optValue = ["default", "dyslexia", "sans-serif", "serif"][idx];
    if (optValue === fontFamily) {
      opt.classList.add("active");
    } else {
      opt.classList.remove("active");
    }
  });
  
  // Restore reading ruler
  const readingRuler = localStorage.getItem("readingRuler") === "true";
  if (readingRuler) {
    const rulerCheckbox = document.querySelector("input[type='checkbox'][onchange*='toggleReadingRuler']");
    if (rulerCheckbox) {
      rulerCheckbox.checked = true;
      toggleReadingRuler(true);
    }
  }
}

// ════════════════════════════════════════════════
// INITIALIZE ON PAGE LOAD
// ════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", function() {
  // Suppress transitions during initial setup
  document.body.classList.add("no-transitions");

  // Close sidebar modules by default
  document.querySelectorAll(".sidebar-module").forEach(module => {
    module.classList.add("collapsed");
  });
  
  // Restore preferences (sync UI elements and checkboxes)
  restorePreferences();
  
  // Apply initial spacing
  applySpacing();
  
  // Update breadcrumb with initial language
  initializeBreadcrumb();
  
  // Initialize collapsible sections
  initializeCollapsibleSections();

  // Re-enable transitions after initial render is complete
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.body.classList.remove("no-transitions");
    });
  });
});

// ════════════════════════════════════════════════
// HANDLE BROWSER BACK/FORWARD (bfcache)
// ════════════════════════════════════════════════
window.addEventListener("pageshow", function(event) {
  // Restore preferences on back/forward navigation
  restorePreferences();
  applySpacing();
});

// ════════════════════════════════════════════════
// BREADCRUMB MANAGEMENT
// ════════════════════════════════════════════════
function initializeBreadcrumb() {
  // The breadcrumb items with data-i18n attributes will be 
  // automatically updated by the changeLanguage() function
  // No additional code needed here
}

// ════════════════════════════════════════════════
// ADVICE SELECTION (PowerPoint Tips)
// ════════════════════════════════════════════════
function selectAdvice(adviceId, button) {
  // Get the parent advice-container
  const container = button.closest(".advice-container");
  
  if (!container) return;
  
  // Remove active class from all buttons in this container only
  container.querySelectorAll(".advice-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  
  // Add active class to clicked button
  button.classList.add("active");
  
  // Hide all advice items in this container only
  container.querySelectorAll(".advice-item").forEach(item => {
    item.classList.remove("active");
  });
  
  // Show selected advice item in this container only
  const selectedAdvice = container.querySelector("#advice-" + adviceId);
  if (selectedAdvice) {
    selectedAdvice.classList.add("active");
  }
}

// ════════════════════════════════════════════════
// SOURCES MANAGEMENT (Gamification Elements)
// ════════════════════════════════════════════════

// Get current language from i18n
function getCurrentLanguage() {
  return localStorage.getItem("language") || "fr";
}

// Get translation by key from i18n
function getTranslation(key) {
  const lang = getCurrentLanguage();
  if (window.translations && window.translations[lang] && window.translations[lang][key]) {
    return window.translations[lang][key];
  }
  // Fallback to French
  if (window.translations && window.translations["fr"] && window.translations["fr"][key]) {
    return window.translations["fr"][key];
  }
  return key; // Return key if not found
}

function toggleSources(elementId) {
  const sourcesDropdown = document.getElementById("sources-" + elementId);
  if (sourcesDropdown) {
    sourcesDropdown.style.display = sourcesDropdown.style.display === "none" ? "block" : "none";
  }
}

function copySources(elementId, sourceIndex) {
  const sourcesDropdown = document.getElementById("sources-" + elementId);
  if (!sourcesDropdown) return;
  
  // Get all source items
  const sourceItems = sourcesDropdown.querySelectorAll(".source-item");
  if (sourceIndex >= sourceItems.length) return;
  
  // Get the source text
  const sourceText = sourceItems[sourceIndex].querySelector("span").textContent;
  
  // Copy to clipboard
  navigator.clipboard.writeText(sourceText).then(() => {
    // Show success feedback
    const copyBtn = sourceItems[sourceIndex].querySelector(".copy-btn");
    const originalText = copyBtn.textContent;
    
    // Get translated success message
    const successMessage = getTranslation("sources_copied");
    copyBtn.textContent = successMessage;
    copyBtn.style.backgroundColor = "#2ECC71";
    
    // Reset after 2 seconds
    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.style.backgroundColor = "";
    }, 2000);
  }).catch(() => {
    alert("Erreur lors de la copie");
  });
}

// Close sources dropdown when clicking outside
document.addEventListener("click", function(event) {
  if (!event.target.closest(".sources-container")) {
    document.querySelectorAll(".sources-dropdown").forEach(dropdown => {
      dropdown.style.display = "none";
    });
  }
});

// ════════════════════════════════════════════════
// DROPDOWN MENU HANDLING (All Devices)
// ════════════════════════════════════════════════

// Global state for dropdown handling
let dropdownState = {
  isProcessing: false,
  activeDropdown: null
};

document.addEventListener("DOMContentLoaded", function() {
  // Handle dropdown button clicks with proper event isolation
  const setupDropdownHandlers = () => {
    const dropdownBtns = document.querySelectorAll(".dropdown-btn");
    
    dropdownBtns.forEach(btn => {
      // Remove old listeners by cloning and replacing
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      // Add new listener
      newBtn.addEventListener("click", handleDropdownButtonClick);
    });
  };
  
  setupDropdownHandlers();
  
  // Handle dropdown button click
  function handleDropdownButtonClick(e) {
    if (dropdownState.isProcessing) return;
    
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    
    dropdownState.isProcessing = true;
    
    const dropdown = this.closest(".dropdown");
    if (!dropdown) {
      dropdownState.isProcessing = false;
      return;
    }
    
    const isOpen = dropdown.classList.contains("active");
    
    // Close all dropdowns
    document.querySelectorAll(".dropdown.active").forEach(d => {
      d.classList.remove("active");
    });
    
    // If already open, navigate to page instead of reopening
    if (isOpen) {
      const btnText = this.getAttribute("data-i18n");
      if (btnText === "pedagogy" && !window.location.href.includes("pedagogie.html")) {
        setTimeout(() => {
          window.location.href = "pedagogie.html";
        }, 100);
      } else if (btnText === "engagement" && !window.location.href.includes("engagement.html")) {
        setTimeout(() => {
          window.location.href = "engagement.html";
        }, 100);
      }
    } else {
      // Open the dropdown
      dropdown.classList.add("active");
      dropdownState.activeDropdown = dropdown;
    }
    
    setTimeout(() => {
      dropdownState.isProcessing = false;
    }, 100);
  }
  
  // Close dropdowns when clicking outside
  document.addEventListener("click", function(e) {
    if (dropdownState.isProcessing) return;
    
    const isDropdownClick = e.target.closest(".dropdown");
    
    if (!isDropdownClick) {
      document.querySelectorAll(".dropdown.active").forEach(d => {
        d.classList.remove("active");
      });
      dropdownState.activeDropdown = null;
    }
  });
  
  // Handle dropdown menu links
  document.addEventListener("click", function(e) {
    const link = e.target.closest(".dropdown-menu a");
    if (link) {
      const dropdown = link.closest(".dropdown");
      if (dropdown) {
        dropdown.classList.remove("active");
        dropdownState.activeDropdown = null;
      }
    }
  });
  
  // Keep dropdown open when hovering on desktop
  const dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach(dropdown => {
    dropdown.addEventListener("mouseenter", function() {
      if (window.innerWidth > 768 && !dropdownState.isProcessing) {
        this.classList.add("active");
        dropdownState.activeDropdown = this;
      }
    });
    
    dropdown.addEventListener("mouseleave", function() {
      if (window.innerWidth > 768) {
        this.classList.remove("active");
        if (dropdownState.activeDropdown === this) {
          dropdownState.activeDropdown = null;
        }
      }
    });
  });
});

// ════════════════════════════════════════════════
// COLLAPSIBLE SECTIONS
// ════════════════════════════════════════════════

function initializeCollapsibleSections() {
  // Find all section titles (both h1 and h2) and make them clickable
  const sectionTitles = document.querySelectorAll(".content-section > h1, .content-section > h2");
  
  sectionTitles.forEach(title => {
    // Add accessibility attributes
    title.setAttribute("role", "button");
    title.setAttribute("tabindex", "0");
    
    // Add chevron indicator if not already present
    if (!title.querySelector(".section-toggle-icon")) {
      const icon = document.createElement("span");
      icon.className = "section-toggle-icon";
      icon.innerHTML = "▼";
      title.appendChild(icon);
    }
    
    // Add click event
    title.addEventListener("click", function() {
      toggleCollapsibleSection(this);
    });
    
    // Add keyboard support (Enter and Space)
    title.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCollapsibleSection(this);
      }
    });
    
    // Mark section as expanded by default
    const section = title.closest(".content-section");
    section.classList.add("expanded");
  });
}

function toggleCollapsibleSection(titleElement) {
  const section = titleElement.closest(".content-section");
  if (!section) return;
  
  const isExpanded = section.classList.contains("expanded");
  
  if (isExpanded) {
    // Collapse
    section.classList.remove("expanded");
    section.classList.add("collapsed");
  } else {
    // Expand
    section.classList.remove("collapsed");
    section.classList.add("expanded");
  }
}

/* ════════════════════════════════════════════════
   MOBILE MENU MANAGEMENT - HAMBURGER DRAWER
════════════════════════════════════════════════ */

function toggleMobileMenu() {
  const menu = document.querySelector(".mobile-menu");
  const overlay = document.querySelector(".mobile-menu-overlay");
  const hamburger = document.querySelector(".hamburger-btn");
  
  if (!menu) return;
  
  const isOpen = menu.classList.contains("active");
  
  if (isOpen) {
    closeMobileMenu();
  } else {
    // Open menu
    menu.classList.add("active");
    overlay.classList.add("active");
    hamburger.classList.add("active");
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
  }
}

function closeMobileMenu() {
  const menu = document.querySelector(".mobile-menu");
  const overlay = document.querySelector(".mobile-menu-overlay");
  const hamburger = document.querySelector(".hamburger-btn");
  
  if (!menu) return;
  
  // Close menu
  menu.classList.remove("active");
  overlay.classList.remove("active");
  hamburger.classList.remove("active");
  document.body.classList.remove("menu-open");
  document.body.style.overflow = "auto";
  
  // Close all expanded groups
  document.querySelectorAll(".mobile-menu-group.active").forEach(group => {
    group.classList.remove("active");
  });
}

function toggleMobileMenuGroup(btn) {
  const group = btn.closest(".mobile-menu-group");
  if (!group) return;
  
  group.classList.toggle("active");
}

/* ════════════════════════════════════════════════
   MOBILE MENU - SYNC ACCESSIBILITY CONTROLS
════════════════════════════════════════════════ */

// Override applyFontSize to update mobile font size display
const originalApplyFontSize = window.applyFontSize;
window.applyFontSize = function() {
  originalApplyFontSize.call(this);
  
  // Update mobile font size display if it exists
  const fontSizeValueMobile = document.getElementById("fontSizeValueMobile");
  if (fontSizeValueMobile) {
    fontSizeValueMobile.textContent = currentFontSize + "%";
  }
};

// Override applySpacing to update mobile spacing display
const originalApplySpacing = window.applySpacing;
window.applySpacing = function() {
  originalApplySpacing.call(this);
  
  // Update mobile spacing display if it exists
  const spacingValueMobile = document.getElementById("spacingValueMobile");
  if (spacingValueMobile) {
    const spacingLabels = {
      "1.2": "Resserré",
      "1.6": "Normal",
      "2.0": "Espacé",
      "2.4": "Très espacé"
    };
    spacingValueMobile.textContent = spacingLabels[currentSpacing] || "Normal";
  }
};

/* ════════════════════════════════════════════════
   CLOSE MOBILE MENU ON ESCAPE KEY
════════════════════════════════════════════════ */

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    const menu = document.querySelector(".mobile-menu");
    if (menu && menu.classList.contains("active")) {
      closeMobileMenu();
    }
  }
});

/* ════════════════════════════════════════════════
   CLOSE MOBILE MENU WHEN CLICKING ON A LINK
════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", function() {
  // Initialize custom select dropdown
  const savedFont = localStorage.getItem("fontFamily") || "default";
  const fontLabels = {
    "default": "Défaut",
    "dyslexia": "Dyslexie",
    "sans-serif": "Sans-serif",
    "serif": "Serif"
  };
  
  const fontFamilyLabel = document.getElementById("fontFamilyLabel");
  if (fontFamilyLabel) {
    fontFamilyLabel.textContent = fontLabels[savedFont] || "Défaut";
  }
  
  // Mark the active option in dropdown
  const options = document.querySelectorAll(".select-option");
  options.forEach((opt, idx) => {
    const optValue = ["default", "dyslexia", "sans-serif", "serif"][idx];
    if (optValue === savedFont) {
      opt.classList.add("active");
    }
  });
  
  // Initial sync of mobile accessibility displays
  const fontSizeValueMobile = document.getElementById("fontSizeValueMobile");
  if (fontSizeValueMobile) {
    fontSizeValueMobile.textContent = currentFontSize + "%";
  }
  
  const spacingValueMobile = document.getElementById("spacingValueMobile");
  if (spacingValueMobile) {
    const spacingLabels = {
      "1.2": "Resserré",
      "1.6": "Normal",
      "2.0": "Espacé",
      "2.4": "Très espacé"
    };
    spacingValueMobile.textContent = spacingLabels[currentSpacing] || "Normal";
  }
});

// ════════════════════════════════════════════════
// FAILSAFE: Ensure chevrons are present even if other scripts remove them
// This handles interference from accessibility-rating.js and applications-data.js
// ════════════════════════════════════════════════
setTimeout(function() {
  const sectionTitles = document.querySelectorAll(".content-section > h1, .content-section > h2");
  
  sectionTitles.forEach(title => {
    // If chevron not present, add it
    if (!title.querySelector(".section-toggle-icon")) {
      const icon = document.createElement("span");
      icon.className = "section-toggle-icon";
      icon.innerHTML = "▼";
      title.appendChild(icon);
    }
  });
}, 500);
