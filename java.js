

// CAPTCHA STATE GLOBAL VARIABLE (Top par define kiya hai)

window.isCaptchaVerified = false;

document.addEventListener("DOMContentLoaded", function() {
  // Elements Selection
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdownLink = document.querySelector('.dropdown > a');
  const form = document.getElementById("smitPersonalInfoForm");
  const addressInput = document.getElementById("address");
  const charCount = document.getElementById("charCount");
  const dropZone = document.getElementById('dropZone');
  const firstButton = document.querySelector(".tab-btn");

  // 1. NAVIGATION & HAMBURGER MENU LOGIC
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !navMenu.classList.contains('active'));
        icon.classList.toggle('fa-xmark', navMenu.classList.contains('active'));
      }
    });
  }

  if (dropdownLink) {
    dropdownLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (navMenu && navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    }
  });

  // Auto-open first tab on load
  if (firstButton) {
    firstButton.click();
  }

  
  // 2. LIVE CHARACTER COUNT LOGIC
  
  if (addressInput && charCount) {
    addressInput.addEventListener("input", (e) => {
      charCount.textContent = `(${e.target.value.length}/220 characters)`;
    });
  }

  // 3. DRAG & DROP FEATURE IMPLEMENTATIO
  if (dropZone) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
      }, false);
    });

    dropZone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      const fileInput = document.getElementById('fileInput');
      
      if (files && files.length && fileInput) {
        fileInput.files = files;
        handleFileSelect(fileInput);
      }
    });
  }

  
  // 4. ADVANCED FORM VALIDATION LOGIC
 
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault(); // Stop page reload

      // Form Fields Value Fetching
      const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
      const phone = document.getElementById("phone") ? document.getElementById("phone").value.trim() : "";
      const fatherPhone = document.getElementById("fatherPhone") ? document.getElementById("fatherPhone").value.trim() : "";
      const cnic = document.getElementById("cnic") ? document.getElementById("cnic").value.trim() : "";
      const fatherCnic = document.getElementById("fatherCnic") ? document.getElementById("fatherCnic").value.trim() : "";

      // Regular Expression Patterns
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const phonePattern = /^03[0-9]{9}$/; 
      const cnicPattern = /^[0-9]{5}-[0-9]{7}-[0-9]{1}$|^[0-9]{13}$/; 

      // Email Validation
      if (email && !emailPattern.test(email)) {
        alert("Please enter a valid email address (e.g., name@example.com).");
        return;
      }

      // Mobile Number Validation
      if (!phonePattern.test(phone)) {
        alert("Please enter a valid 11-digit Phone number starting with 03 (e.g., 03001234567).");
        return;
      }

      if (!phonePattern.test(fatherPhone)) {
        alert("Please enter a valid 11-digit Father's Phone number starting with 03.");
        return;
      }

      // CNIC Validation
      if (!cnicPattern.test(cnic)) {
        alert("Please enter a valid 13-digit CNIC (e.g., 42101-1234567-1 or without dashes).");
        return;
      }

      if (!cnicPattern.test(fatherCnic)) {
        alert("Please enter a valid 13-digit Father's CNIC.");
        return;
      }

      // FIXED: Captcha Strict Verification Check
      if (window.isCaptchaVerified === false) {
        alert("Please verify the captcha before submitting.");
        return;
      }

      // Final Success Action
      alert("Form submitted successfully!");
      form.reset();
      if (charCount) charCount.textContent = "(0/220 characters)";
      
      // FIXED: Reset Captcha UI and State after submit
      window.isCaptchaVerified = false;
      const captchaCheck = document.getElementById('captchaCheck');
      const statusBox = document.getElementById('captchaStatus');
      if (captchaCheck) {
        captchaCheck.disabled = false;
        captchaCheck.checked = false;
        captchaCheck.disabled = true;
      }
      if (statusBox) statusBox.innerText = "";
    });
  }
});


// 5. GLOBAL FUNCTIONS (TAB & FILE MANAGEMENT)

function openTab(evt, tabName) {
  const tabcontents = document.querySelectorAll(".tab-content");
  tabcontents.forEach(content => {
    content.style.display = "none";
    content.classList.remove("active-form");
  });

  const tablinks = document.querySelectorAll(".tab-btn");
  tablinks.forEach(link => {
    link.classList.remove("active", "active-btn");
  });

  const targetForm = document.getElementById(tabName);
  if (targetForm) {
    targetForm.style.display = "block";
    targetForm.classList.add("active-form");
  }
  evt.currentTarget.classList.add("active", "active-btn");
}

function triggerFileInput() {
  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    fileInput.click();
  } else {
    console.error("fileInput element nahi mila!");
  }
}

function handleFileSelect(input) {
  const textLabel = document.getElementById('uploadText');
  if (input && input.files && input.files[0]) {
    const filename = input.files[0].name;
    textLabel.innerHTML = `Selected File: <strong style="color: #007bff;">${filename}</strong>`;
  }
}

// FIXED: Captcha Toggle function 
function toggleCaptchaCheckbox() {
  if (window.isCaptchaVerified === true) return;
  
  const checkbox = document.getElementById('captchaCheck');
  const statusBox = document.getElementById('captchaStatus');
  
  if (checkbox) {
    checkbox.disabled = false;
    checkbox.checked = true;
    checkbox.disabled = true;
  }
  
  if (statusBox) {
    statusBox.innerText = "✓";
    statusBox.style.color = "green";
    statusBox.style.fontWeight = "bold";
  }
  
  window.isCaptchaVerified = true;
}
