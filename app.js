document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  
  // Views
  const formView = document.getElementById('form-view');
  const portalView = document.getElementById('portal-view');
  
  // Form elements
  const setupForm = document.getElementById('profile-setup-form');
  const inputPhoto = document.getElementById('input-photo');
  const inputPhotoUrl = document.getElementById('input-photo-url');
  const photoPreviewBox = document.getElementById('photo-preview-box');
  const photoPreviewImg = document.getElementById('photo-preview-img');
  const removePhotoBtn = document.getElementById('remove-photo-btn');
  
  // Display elements (Portal View)
  const displayStudentName = document.getElementById('student-display-name');
  const displayStudentReg = document.getElementById('student-display-reg');
  const displayStudentEmail = document.getElementById('student-display-email');
  const displayStudentBranch = document.getElementById('student-display-branch');
  const displayStudentSchool = document.getElementById('student-display-school');
  
  const displayHeaderReg = document.getElementById('header-student-reg');
  const headerAvatarImg = document.getElementById('header-avatar-img');
  const studentMainPhoto = document.getElementById('student-main-photo');
  
  const displayHostelApp = document.getElementById('hostel-display-app');
  const displayHostelReg = document.getElementById('hostel-display-reg');
  const displayHostelBlock = document.getElementById('hostel-display-block');
  const displayHostelRoom = document.getElementById('hostel-display-room');
  const displayHostelBed = document.getElementById('hostel-display-bed');
  const displayHostelMess = document.getElementById('hostel-display-mess');
  
  // Actions
  const printBtn = document.getElementById('print-page-btn');
  const editHeaderBtn = document.getElementById('header-edit-trigger');
  const editSidebarBtn = document.getElementById('sidebar-lock-btn');
  const desktopSidebarToggle = document.getElementById('desktop-sidebar-toggle');
  const mobileSidebarToggle = document.getElementById('mobile-sidebar-toggle');
  const sidebarMenu = document.getElementById('vtop-sidebar-menu');
  
  // Timer State
  let timerInterval = null;
  let sessionSecondsRemaining = 600; // 10 minutes

  // Default Fallback Photo (Clean grey user avatar SVG as base64 DataURL)
  const defaultPhotoDataUrl = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23b0bec5'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
  
  let currentPhotoDataUrl = defaultPhotoDataUrl;

  // --- Photo Upload Logic ---

  // Handle file input upload
  inputPhoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        currentPhotoDataUrl = event.target.result;
        photoPreviewImg.src = currentPhotoDataUrl;
        photoPreviewBox.classList.remove('photo-preview-hidden');
        inputPhotoUrl.value = ''; // Clear URL field if file uploaded
      };
      reader.readAsDataURL(file);
    }
  });

  // Handle URL input paste
  inputPhotoUrl.addEventListener('input', (e) => {
    const url = e.target.value.trim();
    if (url) {
      currentPhotoDataUrl = url;
      photoPreviewImg.src = url;
      photoPreviewBox.classList.remove('photo-preview-hidden');
      inputPhoto.value = ''; // Clear file input
    } else {
      resetPhotoToDefault();
    }
  });

  // Remove photo button action
  removePhotoBtn.addEventListener('click', () => {
    resetPhotoToDefault();
  });

  function resetPhotoToDefault() {
    inputPhoto.value = '';
    inputPhotoUrl.value = '';
    currentPhotoDataUrl = defaultPhotoDataUrl;
    photoPreviewBox.classList.add('photo-preview-hidden');
    photoPreviewImg.src = '';
  }

  // Set default images initially
  headerAvatarImg.src = defaultPhotoDataUrl;
  studentMainPhoto.src = defaultPhotoDataUrl;

  // --- Form Submit Logic (View Switching) ---

  setupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Gather all inputs
    const studentName = document.getElementById('input-student-name').value.trim();
    const registerNum = document.getElementById('input-register-number').value.trim();
    const vitEmail = document.getElementById('input-vit-email').value.trim();
    const branch = document.getElementById('input-branch').value.trim();
    const school = document.getElementById('input-school').value.trim();

    const hostelApp = document.getElementById('input-hostel-app-no').value.trim();
    const hostelReg = document.getElementById('input-hostel-reg-no').value.trim();
    const hostelBlock = document.getElementById('input-hostel-block').value.trim();
    const hostelRoom = document.getElementById('input-hostel-room').value.trim();
    const hostelBed = document.getElementById('input-hostel-bed').value.trim();
    const hostelMess = document.getElementById('input-hostel-mess').value.trim();

    // 2. Map values to Portal Replica UI elements
    displayStudentName.textContent = studentName;
    displayStudentReg.textContent = registerNum;
    displayStudentEmail.textContent = vitEmail;
    displayStudentBranch.textContent = branch;
    displayStudentSchool.textContent = school;

    displayHeaderReg.textContent = registerNum;
    
    // Photo mappings
    headerAvatarImg.src = currentPhotoDataUrl;
    studentMainPhoto.src = currentPhotoDataUrl;

    // Hostel Info mappings
    displayHostelApp.textContent = hostelApp;
    displayHostelReg.textContent = hostelReg;
    displayHostelBlock.textContent = hostelBlock;
    displayHostelRoom.textContent = hostelRoom;
    displayHostelBed.textContent = hostelBed;
    displayHostelMess.textContent = hostelMess;

    // 3. Switch view states
    formView.classList.remove('active');
    setTimeout(() => {
      formView.style.display = 'none';
      portalView.style.display = 'flex';
      setTimeout(() => {
        portalView.classList.add('active');
        // Scroll to top
        window.scrollTo(0, 0);
      }, 50);
    }, 400);

    // 4. Start countdown timer
    startSessionTimer();
  });

  // --- Return-To-Form View (Edit Details) ---

  const returnToForm = () => {
    stopSessionTimer();
    
    portalView.classList.remove('active');
    setTimeout(() => {
      portalView.style.display = 'none';
      formView.style.display = 'flex';
      setTimeout(() => {
        formView.classList.add('active');
      }, 50);
    }, 400);
  };

  editHeaderBtn.addEventListener('click', returnToForm);
  editSidebarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    returnToForm();
  });


  // --- Countdown Clock Timer ---

  function startSessionTimer() {
    stopSessionTimer(); // Clean up existing
    sessionSecondsRemaining = 600; // Reset to 10m
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      sessionSecondsRemaining--;
      if (sessionSecondsRemaining <= 0) {
        sessionSecondsRemaining = 600; // Loop count or restart
      }
      updateTimerDisplay();
    }, 1000);
  }

  function stopSessionTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const min = Math.floor(sessionSecondsRemaining / 60);
    const sec = sessionSecondsRemaining % 60;
    const formattedSec = sec < 10 ? '0' + sec : sec;
    document.getElementById('session-clock').textContent = `${min}m ${formattedSec}s`;
  }


  // --- Accordion Logic ---

  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const content = parent.querySelector('.accordion-content');
      
      const isActive = parent.classList.contains('active');
      
      // Close other accordions (Optional, but let's toggle individually like standard accordions)
      // If VTOP allows multiple expanded, toggle individually. Let's toggle individually:
      if (isActive) {
        parent.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        parent.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Set default expanded content height for active item on page load
  const initialActiveItem = document.querySelector('.accordion-item.active');
  if (initialActiveItem) {
    const activeContent = initialActiveItem.querySelector('.accordion-content');
    activeContent.style.maxHeight = activeContent.scrollHeight + 'px';
  }


  // --- Sidebar toggles (Mobile and Desktop resizing) ---

  // Mobile drawer slide-out
  mobileSidebarToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebarMenu.classList.toggle('open');
  });

  // Close sidebar drawer if clicked outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && sidebarMenu.classList.contains('open')) {
      if (!sidebarMenu.contains(e.target) && e.target !== mobileSidebarToggle) {
        sidebarMenu.classList.remove('open');
      }
    }
  });

  // Desktop slim-out toggle
  desktopSidebarToggle.addEventListener('click', () => {
    if (window.innerWidth > 768) {
      if (sidebarMenu.style.width === '0px' || sidebarMenu.style.display === 'none') {
        sidebarMenu.style.display = 'flex';
        sidebarMenu.style.width = '50px';
      } else {
        sidebarMenu.style.width = '0px';
        setTimeout(() => {
          if (sidebarMenu.style.width === '0px') {
            sidebarMenu.style.display = 'none';
          }
        }, 300);
      }
    }
  });


  // --- Print Dialog Trigger ---

  printBtn.addEventListener('click', () => {
    window.print();
  });

});
