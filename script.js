/* ======================================================
   FitLife - Main JavaScript File
   Pages covered: All 7 pages
   Features:
     1. Dark Mode toggle (saved to localStorage)
     2. Mobile hamburger menu
     3. Back to top button
     4. Scroll fade-in animations
     5. BMI Calculator
     6. Diet Plan filter
     7. Exercise search + filter
     8. Login form validation
     9. Signup form validation
    10. Dashboard (water, steps, progress, quotes)
====================================================== */


/* ======================================================
   Run all setup code once the HTML has fully loaded.
   'DOMContentLoaded' fires before images load (faster).
====================================================== */
document.addEventListener('DOMContentLoaded', function () {


  /* ====================================================
     1. DARK MODE TOGGLE
     - Check localStorage to remember user's preference
     - Toggle 'dark' class on <body> when button is clicked
     - CSS variables in style.css handle the color switch
  ==================================================== */

  var darkBtn = document.getElementById('dark-btn');

  // If user previously chose dark mode, apply it immediately
  if (localStorage.getItem('fitlife-theme') === 'dark') {
    document.body.classList.add('dark');
    if (darkBtn) darkBtn.textContent = '☀️'; // Show sun icon in dark mode
  }

  if (darkBtn) {
    darkBtn.addEventListener('click', function () {
      // Toggle the 'dark' class on <body>
      var isDark = document.body.classList.toggle('dark');

      // Save the preference so it persists on page refresh
      localStorage.setItem('fitlife-theme', isDark ? 'dark' : 'light');

      // Update button icon
      darkBtn.textContent = isDark ? '☀️' : '🌙';
    });
  }


  /* ====================================================
     2. HAMBURGER MENU (for mobile screens)
     - Click the hamburger button to toggle nav links
     - Closes the menu when a nav link is clicked
  ==================================================== */

  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');  // Animates bars into X
      navLinks.classList.toggle('open');   // Shows/hides the nav links
    });

    // Close the menu when any link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }


  /* ====================================================
     3. BACK TO TOP BUTTON
     - Shows the button when user scrolls down 300px
     - Scrolls back to top smoothly when clicked
  ==================================================== */

  var backTopBtn = document.getElementById('back-top');

  window.addEventListener('scroll', function () {
    if (!backTopBtn) return;
    if (window.scrollY > 300) {
      backTopBtn.classList.add('visible');   // Shows the button
    } else {
      backTopBtn.classList.remove('visible'); // Hides the button
    }
  });

  if (backTopBtn) {
    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ====================================================
     4. SCROLL ANIMATIONS
     - Elements with class 'fade-in' start invisible
     - IntersectionObserver watches when they scroll into view
     - When visible, adds 'visible' class to make them appear
  ==================================================== */

  // Get all elements that should animate in
  var fadeElements = document.querySelectorAll('.fade-in');

  
   

  // Start watching each fade-in element
  fadeElements.forEach(function (el) {
    observer.observe(el);
  });


  /* ====================================================
     5. BMI CALCULATOR
     Formula: BMI = weight (kg) / (height in metres)²
     Example: 70kg, 175cm → BMI = 70 / (1.75 × 1.75) = 22.9
  ==================================================== */

  var bmiForm = document.getElementById('bmi-form');

  if (bmiForm) {
    bmiForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Stop form from reloading the page

      // Step 1: Read inputs
      var heightCm = parseFloat(document.getElementById('height').value);
      var weightKg = parseFloat(document.getElementById('weight').value);

      // Step 2: Validate — must be positive numbers
      if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
        alert('Please enter valid height and weight!');
        return;
      }

      // Step 3: Convert height from cm to metres
      var heightM = heightCm / 100;

      // Step 4: Calculate BMI
      var bmi = weightKg / (heightM * heightM);
      bmi = Math.round(bmi * 10) / 10; // Round to 1 decimal

      // Step 5: Decide category + tips based on BMI value
      var category, badgeClass, tips;

      if (bmi < 18.5) {
        category  = 'Underweight';
        badgeClass = 'badge-under';
        tips = [
          'Eat calorie-dense foods: nuts, dairy, whole grains',
          'Add healthy snacks between meals',
          'Do strength training to build muscle',
          'Consult a nutritionist for a personal plan'
        ];
      } else if (bmi < 25) {
        category  = 'Normal Weight';
        badgeClass = 'badge-normal';
        tips = [
          'Maintain your current balanced diet',
          'Aim for 150 minutes of exercise per week',
          'Drink 8+ glasses of water daily',
          'Get 7-9 hours of sleep each night'
        ];
      } else if (bmi < 30) {
        category  = 'Overweight';
        badgeClass = 'badge-over';
        tips = [
          'Reduce processed foods and sugary drinks',
          'Start with 30-minute daily walks',
          'Focus on portion control at meals',
          'Track your calorie intake'
        ];
      } else {
        category  = 'Obese';
        badgeClass = 'badge-obese';
        tips = [
          'Consult a doctor before starting diet or exercise',
          'Start with low-impact exercises like swimming',
          'Make small, sustainable lifestyle changes',
          'Avoid crash diets — focus on long-term habits'
        ];
      }

      // Step 6: Show the result in the UI
      showBMIResult(bmi, category, badgeClass, tips);

      // Step 7: Save to history in localStorage
      saveBMIHistory(bmi, category, heightCm, weightKg);
    });
  }

  // ---------- Helper: Display the BMI result ----------
  function showBMIResult(bmi, category, badgeClass, tips) {
    // Hide the placeholder, show the result area
    var placeholder = document.getElementById('bmi-placeholder');
    var resultArea  = document.getElementById('bmi-result');
    if (placeholder) placeholder.style.display = 'none';
    if (resultArea) resultArea.style.display = 'block';

    // Show the BMI number
    var numEl = document.getElementById('bmi-number');
    if (numEl) numEl.textContent = bmi;

    // Show the category badge with correct colour class
    var badgeEl = document.getElementById('bmi-badge');
    if (badgeEl) {
      badgeEl.textContent = category;
      badgeEl.className = 'bmi-badge ' + badgeClass;
    }

    // Move the dot on the colour scale bar
    var dot = document.getElementById('scale-dot');
    if (dot) {
      // Map BMI from range [10..40] to percentage [0..100]
      var clamped    = Math.min(Math.max(bmi, 10), 40);
      var percentage = ((clamped - 10) / (40 - 10)) * 100;
      dot.style.left = percentage + '%';
    }

    // Show the health tips list
    var tipsList = document.getElementById('health-tips');
    if (tipsList) {
      tipsList.innerHTML = tips.map(function (t) {
        return '<li>' + t + '</li>';
      }).join('');
    }
  }

  // ---------- Helper: Save BMI to localStorage history ----------
  function saveBMIHistory(bmi, category, height, weight) {
    // Get existing history array, or start with empty array
    var history = JSON.parse(localStorage.getItem('fitlife-bmi-history') || '[]');

    // Add new entry at the start of the array
    history.unshift({
      bmi: bmi,
      category: category,
      height: height,
      weight: weight,
      date: new Date().toLocaleDateString()
    });

    // Keep only the last 5 entries
    history = history.slice(0, 5);

    // Save back to localStorage
    localStorage.setItem('fitlife-bmi-history', JSON.stringify(history));

    // Re-render the history list on screen
    renderBMIHistory();
  }

  // ---------- Render saved BMI history on page load ----------
  function renderBMIHistory() {
    var listEl  = document.getElementById('bmi-history-list');
    if (!listEl) return;

    var history = JSON.parse(localStorage.getItem('fitlife-bmi-history') || '[]');

    if (history.length === 0) {
      listEl.innerHTML = '<p class="history-empty">No calculations yet. Try above!</p>';
      return;
    }

    // Build one row per history entry
    listEl.innerHTML = history.map(function (item) {
      return '<div class="history-row">' +
        '<span>' + item.date + '</span>' +
        '<span>' + item.height + 'cm / ' + item.weight + 'kg</span>' +
        '<span class="history-bmi">BMI: ' + item.bmi + '</span>' +
        '<span>' + item.category + '</span>' +
      '</div>';
    }).join('');
  }

  renderBMIHistory(); // Show history when page loads


  /* ====================================================
     6. DIET PLAN FILTER
     - Reads data-filter attribute on the clicked button
     - Hides/shows diet cards based on their data-category
  ==================================================== */

  var filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Remove 'active' highlight from all buttons
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      // Highlight the clicked button
      btn.classList.add('active');

      var filter    = btn.getAttribute('data-filter');
      var dietCards = document.querySelectorAll('.diet-card');

      dietCards.forEach(function (card) {
        var category = card.getAttribute('data-category') || '';

        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hidden'); // Show this card
        } else {
          card.classList.add('hidden');    // Hide this card
        }
      });
    });
  });


  /* ====================================================
     7. EXERCISE SEARCH + FILTER
     - Search bar: hides cards that don't match the text
     - Category buttons: filter by muscle group
     - Both filters work together at the same time
  ==================================================== */

  var searchInput  = document.getElementById('exercise-search');
  var catBtns      = document.querySelectorAll('.cat-btn');
  var noResults    = document.getElementById('no-results');
  var activeFilter = 'all'; // Track which category is selected

  // When a category button is clicked
  catBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      catBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-category');
      filterExercises(); // Re-run the combined filter
    });
  });

  // When user types in the search box
  if (searchInput) {
    searchInput.addEventListener('input', filterExercises);
  }

  // ---------- Apply both search AND category filter ----------
  function filterExercises() {
    var searchText    = searchInput ? searchInput.value.toLowerCase().trim() : '';
    var cards         = document.querySelectorAll('.exercise-card');
    var visibleCount  = 0;

    cards.forEach(function (card) {
      var name     = (card.getAttribute('data-name')     || '').toLowerCase();
      var category = (card.getAttribute('data-category') || '').toLowerCase();

      var matchSearch   = !searchText || name.includes(searchText);
      var matchCategory = activeFilter === 'all' || category === activeFilter;

      if (matchSearch && matchCategory) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // Show "no results" message if zero cards are visible
    if (noResults) {
      noResults.classList.toggle('show', visibleCount === 0);
    }
  }


  /* ====================================================
     8. LOGIN FORM VALIDATION
     - Checks email and password before logging in
     - Shows error messages below each field
  ==================================================== */

  var loginForm = document.getElementById('login-form');

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevent page reload

      var email    = document.getElementById('login-email');
      var password = document.getElementById('login-password');
      var valid    = true;

      // Clear previous errors
      setError(email,    'login-email-error',    '');
      setError(password, 'login-pass-error',     '');

      // Check email has '@' sign
      if (!email.value.includes('@') || !email.value.trim()) {
        setError(email, 'login-email-error', 'Enter a valid email address');
        valid = false;
      }

      // Check password is at least 6 characters
      if (password.value.length < 6) {
        setError(password, 'login-pass-error', 'Password must be at least 6 characters');
        valid = false;
      }

      if (valid) doLogin(email.value, password.value);
    });
  }

  // ---------- Check credentials against localStorage ----------
  function doLogin(email, password) {
    var users = JSON.parse(localStorage.getItem('fitlife-users') || '[]');
    var user  = users.find(function (u) { return u.email === email; });

    if (!user) {
      // No account found
      setError(
        document.getElementById('login-email'),
        'login-email-error',
        'No account with this email. Please sign up first.'
      );
    } else if (user.password !== password) {
      // Wrong password
      setError(
        document.getElementById('login-password'),
        'login-pass-error',
        'Incorrect password. Please try again.'
      );
    } else {
      // Login success — save session and go to dashboard
      localStorage.setItem('fitlife-current-user', JSON.stringify(user));
      window.location.href = 'dashboard.html';
    }
  }

  // Show/hide password for login
  setupPwdToggle('login-pwd-toggle', 'login-password');


  /* ====================================================
     9. SIGNUP FORM VALIDATION
     - Validates all 5 fields
     - Saves new user to localStorage
     - Shows a success popup, then redirects to login
  ==================================================== */

  var signupForm = document.getElementById('signup-form');

  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name     = document.getElementById('signup-name');
      var email    = document.getElementById('signup-email');
      var password = document.getElementById('signup-password');
      var confirm  = document.getElementById('signup-confirm');
      var age      = document.getElementById('signup-age');
      var genders  = document.querySelectorAll('input[name="gender"]');
      var valid    = true;

      // Reset all errors
      setError(name,     'name-error',     '');
      setError(email,    'email-error',    '');
      setError(password, 'password-error', '');
      setError(confirm,  'confirm-error',  '');
      setError(age,      'age-error',      '');

      // Validate name is not empty
      if (!name.value.trim()) {
        setError(name, 'name-error', 'Full name is required');
        valid = false;
      }

      // Validate email format
      if (!email.value.includes('@') || !email.value.includes('.')) {
        setError(email, 'email-error', 'Enter a valid email address');
        valid = false;
      }

      // Validate password length
      if (password.value.length < 6) {
        setError(password, 'password-error', 'Password must be at least 6 characters');
        valid = false;
      }

      // Validate both passwords match
      if (confirm.value !== password.value) {
        setError(confirm, 'confirm-error', 'Passwords do not match');
        valid = false;
      }

      // Validate age is a sensible number
      var ageVal = parseInt(age.value);
      if (!ageVal || ageVal < 10 || ageVal > 100) {
        setError(age, 'age-error', 'Enter a valid age (10-100)');
        valid = false;
      }

      // Validate gender is selected
      var selectedGender = '';
      genders.forEach(function (g) { if (g.checked) selectedGender = g.value; });
      var genderError = document.getElementById('gender-error');
      if (!selectedGender) {
        if (genderError) genderError.textContent = 'Please select your gender';
        valid = false;
      } else {
        if (genderError) genderError.textContent = '';
      }

      if (valid) {
        // Save the new user
        createUser({
          name:     name.value.trim(),
          email:    email.value.trim(),
          password: password.value,
          age:      ageVal,
          gender:   selectedGender
        });
      }
    });
  }

  // Save new user to localStorage users array
  function createUser(userData) {
    var users = JSON.parse(localStorage.getItem('fitlife-users') || '[]');

    // Check if email is already registered
    var alreadyExists = users.find(function (u) { return u.email === userData.email; });
    if (alreadyExists) {
      setError(
        document.getElementById('signup-email'),
        'email-error',
        'An account with this email already exists'
      );
      return;
    }

    users.push(userData);
    localStorage.setItem('fitlife-users', JSON.stringify(users));
    showSuccessPopup(userData.name);
  }

  // Show a popup, then redirect to login after 2.5s
  function showSuccessPopup(name) {
    var popup    = document.getElementById('success-popup');
    var nameSpan = document.getElementById('success-name');
    if (popup) {
      if (nameSpan) nameSpan.textContent = name;
      popup.classList.add('show');
      setTimeout(function () {
        window.location.href = 'login.html';
      }, 2500);
    }
  }

  // Setup password toggles for signup form
  setupPwdToggle('signup-pwd-toggle',  'signup-password');
  setupPwdToggle('confirm-pwd-toggle', 'signup-confirm');


  /* ====================================================
     10. DASHBOARD
  ==================================================== */

  // --- Water Tracker ---
  // Load saved count (or 0) from localStorage
  var waterCount = parseInt(localStorage.getItem('fitlife-water') || '0');
  var glasses    = document.querySelectorAll('.glass');

  // Apply saved state to the glasses on page load
  updateGlasses();

  glasses.forEach(function (glass, index) {
    glass.addEventListener('click', function () {
      // Toggle: if already filled, reduce count; else increase
      if (index < waterCount) {
        waterCount = index;          // Clicking a filled glass un-fills it and above
      } else {
        waterCount = index + 1;      // Fill up to and including this glass
      }
      localStorage.setItem('fitlife-water', waterCount);
      updateGlasses();
    });
  });

  // Color the glasses based on waterCount
  function updateGlasses() {
    var countEl = document.getElementById('water-count');
    if (countEl) countEl.textContent = waterCount;
    glasses.forEach(function (glass, i) {
      if (i < waterCount) {
        glass.classList.add('filled');
      } else {
        glass.classList.remove('filled');
      }
    });
  }

  // --- Step Counter ---
  var steps     = parseInt(localStorage.getItem('fitlife-steps') || '0');
  var stepGoal  = 10000;

  updateSteps(); // Display saved steps on load

  var addStepsBtn   = document.getElementById('add-steps');
  var resetStepsBtn = document.getElementById('reset-steps');

  if (addStepsBtn) {
    addStepsBtn.addEventListener('click', function () {
      steps += 500; // Add 500 steps per click
      localStorage.setItem('fitlife-steps', steps);
      updateSteps();
    });
  }

  if (resetStepsBtn) {
    resetStepsBtn.addEventListener('click', function () {
      steps = 0;
      localStorage.setItem('fitlife-steps', steps);
      updateSteps();
    });
  }

  // Update step count display and progress bar
  function updateSteps() {
    var numEl  = document.getElementById('step-count');
    var pctEl  = document.getElementById('step-pct');
    var barEl  = document.getElementById('step-bar');

    var pct    = Math.min((steps / stepGoal) * 100, 100);

    if (numEl) numEl.textContent  = steps.toLocaleString(); // e.g. "5,000"
    if (pctEl) pctEl.textContent  = Math.round(pct) + '%';
    if (barEl) barEl.style.width  = pct + '%';
  }

  // --- Workout Progress Bars ---
  // Animate all progress bars that have a data-width attribute
  var progressBars = document.querySelectorAll('.progress-fill[data-width]');
  progressBars.forEach(function (bar) {
    // Delay so the animation is visible when page loads
    setTimeout(function () {
      bar.style.width = bar.getAttribute('data-width');
    }, 300);
  });

  // --- Motivational Quote Generator ---
  var quotes = [
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { text: "The body achieves what the mind believes.", author: "Unknown" },
    { text: "Success starts with self-discipline.", author: "Unknown" },
    { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
    { text: "Don't wish for it. Work for it.", author: "Unknown" },
    { text: "Sweat is just fat crying.", author: "Unknown" },
    { text: "It never gets easier, you just get better.", author: "Unknown" },
    { text: "Train insane or remain the same.", author: "Unknown" }
  ];

  function showRandomQuote() {
    var q       = quotes[Math.floor(Math.random() * quotes.length)];
    var textEl  = document.getElementById('quote-text');
    var authEl  = document.getElementById('quote-author');
    if (textEl) textEl.textContent = '"' + q.text + '"';
    if (authEl) authEl.textContent = '— ' + q.author;
  }

  showRandomQuote(); // Show a quote when page loads

  var newQuoteBtn = document.getElementById('new-quote');
  if (newQuoteBtn) {
    newQuoteBtn.addEventListener('click', showRandomQuote);
  }

  // --- Show logged-in user's name in greeting ---
  var savedUser = JSON.parse(localStorage.getItem('fitlife-current-user') || 'null');
  var greetEl   = document.getElementById('user-greeting');
  if (greetEl && savedUser) {
    greetEl.textContent = 'Welcome back, ' + savedUser.name + '! 💪';
  }


  /* ====================================================
     HELPER FUNCTIONS
     These are small reusable utility functions used above.
  ==================================================== */

  // Show an error message below an input field
  function setError(inputEl, errorId, message) {
    var errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      if (message) {
        inputEl.classList.add('error');    // Red border
      } else {
        inputEl.classList.remove('error'); // Remove red border
      }
    }
  }

  // Toggle password field between type="password" and type="text"
  function setupPwdToggle(toggleBtnId, inputId) {
    var toggleBtn = document.getElementById(toggleBtnId);
    var inputEl   = document.getElementById(inputId);
    if (!toggleBtn || !inputEl) return;

    toggleBtn.addEventListener('click', function () {
      // Switch between showing and hiding the password
      if (inputEl.type === 'password') {
        inputEl.type = 'text';
        toggleBtn.textContent = '🙈'; // Change icon
      } else {
        inputEl.type = 'password';
        toggleBtn.textContent = '👁️'; // Change icon back
      }
    });
  }


}); // END of DOMContentLoaded
