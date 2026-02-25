// Registration Logic with EmailJS Integration



let currentStep = 1;

let registrationData = {};

let verificationCode = '';



function showAlert(message, type) {

  const alertBox = document.getElementById('alertBox');

  alertBox.textContent = message;

  alertBox.className = 'alert alert-' + type + ' show';

  setTimeout(() => {

    alertBox.classList.remove('show');

  }, 5000);

}



function nextStep() {

  // Validate Step 1

  const firstName = document.getElementById('firstName').value.trim();

  const lastName = document.getElementById('lastName').value.trim();

  const username = document.getElementById('username').value.trim();

  const country = document.getElementById('country').value;



  if (!firstName || !lastName || !username || !country) {

    showAlert('الرجاء إكمال جميع الحقول المطلوبة', 'error');

    return;

  }



  // Check if username exists

  const users = JSON.parse(localStorage.getItem('registered_users') || '[]');

  if (users.find(u => u.username === username)) {

    showAlert('اسم المستخدم مستخدم بالفعل', 'error');

    return;

  }



  registrationData.firstName = firstName;

  registrationData.lastName = lastName;

  registrationData.username = username;

  registrationData.country = country;



  goToStep(2);

}



function prevStep() {

  goToStep(currentStep - 1);

}



function goToStep(step) {

  // Hide all sections

  document.querySelectorAll('.form-section').forEach(section => {

    section.classList.remove('active');

  });



  // Show target section

  document.getElementById('step' + step).classList.add('active');



  // Update step indicators

  document.querySelectorAll('.step').forEach((stepEl, index) => {

    if (index + 1 < step) {

      stepEl.classList.add('completed');

      stepEl.classList.remove('active');

    } else if (index + 1 === step) {

      stepEl.classList.add('active');

      stepEl.classList.remove('completed');

    } else {

      stepEl.classList.remove('active', 'completed');

    }

  });



  currentStep = step;

}



function previewAvatar() {

  const file = document.getElementById('avatar').files[0];

  if (file) {

    const reader = new FileReader();

    reader.onload = function (e) {

      const preview = document.getElementById('avatarPreview');

      preview.src = e.target.result;

      preview.classList.add('show');

      document.getElementById('fileLabel').innerHTML = '✅ تم اختيار الصورة';

    };

    reader.readAsDataURL(file);

  }

}



async function register() {

  const email = document.getElementById('email').value.trim();

  const phone = document.getElementById('phone').value.trim();

  const password = document.getElementById('password').value;

  const confirmPassword = document.getElementById('confirmPassword').value;

  const avatarFile = document.getElementById('avatar').files[0];



  // Validation

  if (!email || !password || !confirmPassword) {

    showAlert('الرجاء إكمال الحقول المطلوبة', 'error');

    return;

  }



  // Email validation

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {

    showAlert('البريد الإلكتروني غير صحيح', 'error');

    return;

  }



  // Password validation

  if (password.length < 6) {

    showAlert('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');

    return;

  }



  if (password !== confirmPassword) {

    showAlert('كلمات المرور غير متطابقة', 'error');

    return;

  }



  // Check if email exists

  const users = JSON.parse(localStorage.getItem('registered_users') || '[]');

  if (users.find(u => u.email === email)) {

    showAlert('البريد الإلكتروني مسجل بالفعل', 'error');

    return;

  }



  // Get avatar as base64

  let avatar = '';

  if (avatarFile) {

    avatar = document.getElementById('avatarPreview').src;



    // Validate avatar data

    if (avatar.startsWith('data:image/')) {

      // Check for corrupted data URLs

      if (avatar.includes('data:image/png;base...') ||

        avatar.includes('data:image/jpeg;base...') ||

        avatar.length < 100) {

        console.warn('Invalid avatar data detected, using default');

        avatar = ''; // Clear invalid avatar

      } else {

        // Limit avatar size to prevent quota issues

        if (avatar.length > 50000) {

          avatar = avatar.substring(0, 50000) + '...';

        }

      }

    }

  }



  // Store registration data

  registrationData.email = email;

  registrationData.phone = phone;

  registrationData.password = password;

  registrationData.avatar = avatar;

  registrationData.verified = true; // Auto-verified

  registrationData.createdAt = new Date().toISOString();



  // Save to users list directly (no verification needed)

  users.push(registrationData);

  localStorage.setItem('registered_users', JSON.stringify(users));



  // Auto login

  localStorage.setItem('ramadanUser', registrationData.username);

  localStorage.setItem('ramadanUserAvatar', registrationData.avatar || '');

  localStorage.setItem('currentUserEmail', registrationData.email);

  localStorage.setItem('isLoggedIn', 'true');



  showAlert('🎉 تم إنشاء الحساب بنجاح! جاري التحويل...', 'success');



  setTimeout(() => {

    window.location.href = 'index.html';

  }, 2000);

}






// Initialize

document.addEventListener('DOMContentLoaded', () => {

  // Auto focus first field

  document.getElementById('firstName').focus();

});

