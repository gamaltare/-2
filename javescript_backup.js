// Global Functions - Available for all onclick events

// Navigation
function showPage(pageName) {
  console.log('عرض الصفحة:', pageName);
  
  const pageId = pageName + 'Page';
  const pageElement = document.getElementById(pageId);
  
  if (!pageElement) {
    console.error('لم يتم العثور على الصفحة:', pageId);
    alert('⚠️ خطأ: لم يتم العثور على الصفحة ' + pageId);
    return;
  }
  
  // إخفاء جميع الصفحات
  document.querySelectorAll('.page-section').forEach(page => {
    page.classList.remove('active');
  });
  
  // عرض الصفحة المطلوبة
  pageElement.classList.add('active');
  console.log('تم عرض الصفحة:', pageId);
  
  // Close mobile menu
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  if (navLinks) navLinks.classList.remove('active');
  if (menuToggle) menuToggle.classList.remove('active');
}

// Auth Modal
function openAuthModal() {
  document.getElementById('authModal').classList.add('active');
  showAuthLogin();
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('active');
}

function showAuthLogin() {
  document.querySelectorAll('.reg-step').forEach(el => el.classList.remove('active'));
  document.getElementById('authLogin').classList.add('active');
  document.getElementById('authTitle').textContent = '🌙 تسجيل الدخول';
}

function showAuthRegister() {
  document.querySelectorAll('.reg-step').forEach(el => el.classList.remove('active'));
  document.getElementById('authRegister').classList.add('active');
  document.getElementById('authTitle').textContent = '📝 إنشاء حساب جديد';
}

// Ramadan Countdown
function updateRamadanCountdown() {
  try {
    const cairo = getCairoNowComponents();
    const cairoDateKey = cairo.dateKey;
    const ramadanStartKey = RAMADAN_2026_START.toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
    
    const [ry, rm, rd] = ramadanStartKey.split('-').map(Number);
    const ramadanStartDate = new Date(ry, rm - 1, rd);
    const [cy, cm, cd] = cairoDateKey.split('-').map(Number);
    const cairoFullDate = new Date(cy, cm - 1, cd);
    
    const msPerDay = 24 * 60 * 60 * 1000;
    const diffMs = cairoFullDate.getTime() - ramadanStartDate.getTime();
    
    if (diffMs < 0) {
      const absMs = Math.abs(diffMs);
      const days = Math.ceil(absMs / msPerDay);
      
      const now = new Date();
      const cairo2 = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Cairo' }));
      const diff = RAMADAN_2026_START - cairo2;
      
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      const displayEl = document.getElementById('ramadanCountdownDisplay');
      if (displayEl) displayEl.textContent = `${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
      
      const msgEl = document.getElementById('ramadanMessage');
      if (msgEl) msgEl.textContent = 'حتى بداية شهر رمضان المبارك';
      
      const dayEl = document.getElementById('dayNumber');
      if (dayEl) dayEl.textContent = '0';
      
      const remEl = document.getElementById('remainingDays');
      if (remEl) remEl.textContent = days;
      
      ramadanDay = 0;
    } else {
      const ramadanEndDate = new Date(ry, rm - 1, rd + 30);
      
      if (cairoFullDate < ramadanEndDate) {
        ramadanDay = Math.floor(diffMs / msPerDay) + 1;
        
        const displayEl = document.getElementById('ramadanCountdownDisplay');
        if (displayEl) displayEl.textContent = `اليوم ${ramadanDay} من رمضان`;
        
        const msgEl = document.getElementById('ramadanMessage');
        if (msgEl) msgEl.textContent = 'تقبل الله صيامكم وقيامكم';
        
        const dayEl = document.getElementById('dayNumber');
        if (dayEl) dayEl.textContent = ramadanDay;
        
        const remEl = document.getElementById('remainingDays');
        if (remEl) remEl.textContent = ramadanTotalDays - ramadanDay;
        
        if (ramadanDay === 1 && !localStorage.getItem('ramadanAlertShown')) {
          alert('🌙 رمضان كريم! بداية الشهر الفضيل 🌙');
          localStorage.setItem('ramadanAlertShown', 'true');
        }
      } else {
        const displayEl = document.getElementById('ramadanCountdownDisplay');
        if (displayEl) displayEl.textContent = 'انتهى رمضان';
        
        const msgEl = document.getElementById('ramadanMessage');
        if (msgEl) msgEl.textContent = 'نسأل الله أن يتقبل منا ومنكم';
        
        const dayEl = document.getElementById('dayNumber');
        if (dayEl) dayEl.textContent = ramadanTotalDays;
        
        const remEl = document.getElementById('remainingDays');
        if (remEl) remEl.textContent = 0;
        
        ramadanDay = 0;
      }
    }
  } catch (err) {
    console.error('❌ خطأ في updateRamadanCountdown:', err);
  }
}

function getCairoNowComponents() {
  try {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour12: false });
    const [hh, mm, ss] = timeStr.split(':').map(s => parseInt(s, 10));
    const dateKey = now.toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
    
    if (isNaN(hh) || isNaN(mm) || isNaN(ss)) {
      const localNow = new Date();
      const localTime = {
        hours: localNow.getHours(),
        minutes: localNow.getMinutes(),
        seconds: localNow.getSeconds(),
        dateKey: localNow.toLocaleDateString('en-CA')
      };
      return localTime;
    }
    
    const result = { hours: hh, minutes: mm, seconds: ss, dateKey };
    return result;
  } catch (err) {
    const fallback = {
      hours: new Date().getHours(),
      minutes: new Date().getMinutes(),
      seconds: new Date().getSeconds(),
      dateKey: new Date().toLocaleDateString('en-CA')
    };
    return fallback;
  }
}

// Utility Functions
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('active');
}

function closeImageModal() {
  document.getElementById('imageModal').classList.remove('active');
}

function openImage(src) {
  const modalImageEl = document.getElementById('modalImage');
  modalImageEl.src = src;
  document.getElementById('imageModal').classList.add('active');
}

// Quran Functions
function nextAyah() {
  if (typeof currentVerseIndex !== 'undefined' && typeof quranVerses !== 'undefined') {
    currentVerseIndex = (currentVerseIndex + 1) % quranVerses.length;
    // Update display logic here
    updateAyahDisplay();
  }
}

function previousAyah() {
  if (typeof currentVerseIndex !== 'undefined' && typeof quranVerses !== 'undefined') {
    currentVerseIndex = (currentVerseIndex - 1 + quranVerses.length) % quranVerses.length;
    // Update display logic here
    updateAyahDisplay();
  }
}

function updateAyahDisplay() {
  if (typeof currentVerseIndex !== 'undefined' && typeof quranVerses !== 'undefined') {
    const ayahEl = document.getElementById('ayahDisplay');
    const translationEl = document.getElementById('translationDisplay');
    
    if (ayahEl && quranVerses[currentVerseIndex]) {
      ayahEl.textContent = quranVerses[currentVerseIndex].text;
    }
    
    if (translationEl && quranVerses[currentVerseIndex]) {
      translationEl.textContent = quranVerses[currentVerseIndex].translation;
    }
  }
}

function playReader(reader, name) {
  const audioPlayer = document.getElementById('audioPlayer');
  if (audioPlayer && typeof readerAudioUrls !== 'undefined') {
    audioPlayer.src = readerAudioUrls[reader];
    audioPlayer.play();
  }
}

// Prayer Functions
function markAllDoneToday() {
  if (confirm('هل أنت متأكد من تعليم جميع الصلوات اليوم؟')) {
    const dateKey = getDateKey(new Date());
    const status = {
      fajr: true,
      dhuhr: true,
      asr: true,
      maghrib: true,
      isha: true
    };
    savePrayerStatus(dateKey, status);
    loadTodayPrayers();
  }
}

function clearTodayStatus() {
  if (confirm('هل أنت متأكد من مسح حالة الصلوات اليوم؟')) {
    const dateKey = getDateKey(new Date());
    localStorage.removeItem('prayers_' + dateKey);
    loadTodayPrayers();
  }
}

function getDateKey(date) {
  return new Date(date).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
}

function savePrayerStatus(dateKey, status) {
  localStorage.setItem('prayers_' + dateKey, JSON.stringify(status));
}

function loadTodayPrayers() {
  const dateKey = getDateKey(new Date());
  const status = loadPrayerStatus(dateKey);
  updatePrayerUI(status);
}

function loadPrayerStatus(dateKey) {
  const raw = localStorage.getItem('prayers_' + dateKey);
  return raw ? JSON.parse(raw) : {};
}

function updatePrayerUI(status) {
  ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(prayer => {
    const checkbox = document.getElementById(prayer + 'Done');
    if (checkbox) {
      checkbox.checked = status[prayer] || false;
    }
  });
}

// Tasbih (Counter) Functions
let tasbihCount = 0;
let currentTasbihType = 'سبحان الله';

function incrementTasbih() {
  tasbihCount++;
  updateTasbihDisplay();
  saveTasbihCount();
}

function resetTasbih() {
  tasbihCount = 0;
  updateTasbihDisplay();
  saveTasbihCount();
}

function changeTasbihType(type) {
  currentTasbihType = type;
  tasbihCount = 0;
  updateTasbihDisplay();
  saveTasbihCount();
}

function updateTasbihDisplay() {
  const countEl = document.getElementById('tasbihCount');
  const typeEl = document.getElementById('tasbihType');
  
  if (countEl) countEl.textContent = tasbihCount;
  if (typeEl) typeEl.textContent = currentTasbihType;
}

function saveTasbihCount() {
  localStorage.setItem('tasbihCount', tasbihCount);
  localStorage.setItem('currentTasbihType', currentTasbihType);
}

function loadTasbihCount() {
  tasbihCount = parseInt(localStorage.getItem('tasbihCount') || '0');
  currentTasbihType = localStorage.getItem('currentTasbihType') || 'سبحان الله';
  updateTasbihDisplay();
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 بدء تحميل الموقع...');
  
  // Start Ramadan countdown
  if (typeof RAMADAN_2026_START !== 'undefined') {
    updateRamadanCountdown();
    setInterval(updateRamadanCountdown, 1000);
  }
  
  // Load today's prayers
  loadTodayPrayers();
  
  // Load tasbih count
  loadTasbihCount();
  
  // Initialize Mushaf functions
  initializeMushaf();
  
  // Initialize user interface
  updateUserInterface();
  
  // Initialize other components
  console.log('✅ تم تهيئة جميع الوظائف');
});

// User Interface Functions
function updateUserInterface() {
  // Update user avatar and info
  const currentUser = localStorage.getItem('ramadanUser') || 'ضيف';
  const userAvatar = localStorage.getItem('ramadanUserAvatar') || 'https://ui-avatars.com/api/?name=Guest&background=random';
  
  // Update profile displays
  const userAvatarElements = document.querySelectorAll('.user-avatar, #userAvatar');
  const userNameElements = document.querySelectorAll('.user-name, #userName');
  
  userAvatarElements.forEach(el => {
    if (el) el.src = userAvatar;
  });
  
  userNameElements.forEach(el => {
    if (el) el.textContent = currentUser;
  });
  
  // Load community posts to show user activity
  loadCommunityPosts();
}

// Enhanced user data management
function saveUserData(username, email, avatar) {
  localStorage.setItem('ramadanUser', username);
  localStorage.setItem('currentUserEmail', email);
  localStorage.setItem('ramadanUserAvatar', avatar);
  
  // Update interface
  updateUserInterface();
  
  console.log('✅ تم حفظ بيانات المستخدم:', username);
}

function loadUserData() {
  const username = localStorage.getItem('ramadanUser');
  const email = localStorage.getItem('currentUserEmail');
  const avatar = localStorage.getItem('ramadanUserAvatar');
  
  return {
    username: username || 'ضيف',
    email: email || '',
    avatar: avatar || 'https://ui-avatars.com/api/?name=Guest&background=random'
  };
}

function logout() {
  if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
    // Clear user data
    localStorage.removeItem('ramadanUser');
    localStorage.removeItem('currentUserEmail');
    localStorage.removeItem('ramadanUserAvatar');
    localStorage.removeItem('isLoggedIn');
    
    // Update interface
    updateUserInterface();
    
    // Show message
    alert('تم تسجيل الخروج بنجاح');
    
    // Redirect to home
    showPage('home');
  }
}

// Mushaf Functions
function displayMushaContent() {
  const select = document.getElementById('mushafSurahSelect');
  if (!select) return;
  
  const selectedSurah = select.value;
  const contentDiv = document.getElementById('mushafContent');
  
  if (!contentDiv) return;
  
  if (!selectedSurah) {
    contentDiv.innerHTML = '<p style="text-align: center; color: #666;">الرجاء اختيار سورة لعرضها</p>';
    return;
  }
  
  // Load surah content (this would typically load from a JSON file or API)
  loadSurahContent(selectedSurah);
}

function loadSurahContent(surahId) {
  const contentDiv = document.getElementById('mushafContent');
  if (!contentDiv) return;
  
  // Show loading
  contentDiv.innerHTML = '<p style="text-align: center;">جاري تحميل السورة...</p>';
  
  // Try to load from surahs.json
  fetch('surahs.json')
    .then(response => response.json())
    .then(data => {
      const surah = data.find(s => s.id === surahId);
      if (surah) {
        displaySurahInMushaf(surah);
      } else {
        contentDiv.innerHTML = '<p style="text-align: center; color: red;">لم يتم العثور على السورة</p>';
      }
    })
    .catch(err => {
      console.error('Error loading surah:', err);
      contentDiv.innerHTML = '<p style="text-align: center; color: red;">حدث خطأ في تحميل السورة</p>';
    });
}

function displaySurahInMushaf(surah) {
  const contentDiv = document.getElementById('mushafContent');
  if (!contentDiv) return;
  
  let html = `
    <div style="direction: rtl; text-align: right; line-height: 2; font-size: 1.2rem; padding: 2rem; background: #fefefe; border-radius: 8px;">
      <h2 style="text-align: center; color: #1a472a; margin-bottom: 2rem;">${surah.name}</h2>
      <p style="text-align: center; color: #666; margin-bottom: 1rem;">سورة ${surah.id} - ${surah.versesCount} آية</p>
      <div class="surah-content">
  `;
  
  // Add verses (simplified version - in real implementation, this would load actual verses)
  for (let i = 1; i <= Math.min(surah.versesCount, 10); i++) {
    html += `
      <div style="margin-bottom: 1rem; padding: 1rem; border-bottom: 1px solid #eee;">
        <span style="color: #1a472a; font-weight: bold;">${i}.</span>
        <span style="margin-right: 1rem;">(الآية ${i} من سورة ${surah.name})</span>
      </div>
    `;
  }
  
  html += `
      </div>
      <p style="text-align: center; color: #666; margin-top: 2rem;">
        ${surah.versesCount > 10 ? `... و ${surah.versesCount - 10} آية أخرى` : 'تم عرض جميع الآيات'}
      </p>
    </div>
  `;
  
  contentDiv.innerHTML = html;
}

function initializeMushaf() {
  // Load surahs into select
  fetch('surahs.json')
    .then(response => response.json())
    .then(data => {
      const select = document.getElementById('mushafSurahSelect');
      if (select) {
        // Clear existing options
        select.innerHTML = '<option value="">-- اختر السورة --</option>';
        
        // Add surah options
        data.forEach(surah => {
          const option = document.createElement('option');
          option.value = surah.id;
          option.textContent = `${surah.id}. ${surah.name}`;
          select.appendChild(option);
        });
      }
    })
    .catch(err => {
      console.error('Error loading surahs:', err);
    });
}

// Navigation functions for Mushaf
function nextMushafSurah() {
  const select = document.getElementById('mushafSurahSelect');
  if (!select || !select.options.length) return;
  
  const currentIndex = select.selectedIndex;
  const nextIndex = (currentIndex + 1) % select.options.length;
  
  select.selectedIndex = nextIndex;
  displayMushaContent();
}

function previousMushafSurah() {
  const select = document.getElementById('mushafSurahSelect');
  if (!select || !select.options.length) return;
  
  const currentIndex = select.selectedIndex;
  const prevIndex = currentIndex === 0 ? select.options.length - 1 : currentIndex - 1;
  
  select.selectedIndex = prevIndex;
  displayMushaContent();
}

// Community Functions
function publishCommunityPost() {
  const text = document.getElementById('communityPostText')?.value?.trim();
  if (!text) {
    alert('الرجاء كتابة شيء قبل النشر');
    return;
  }
  
  // Simple post creation for demo
  const post = {
    id: Date.now(),
    author: localStorage.getItem('ramadanUser') || 'ضيف',
    content: text,
    timestamp: new Date().toISOString(),
    likes: 0,
    comments: []
  };
  
  // Save to localStorage
  let posts = JSON.parse(localStorage.getItem('community_posts') || '[]');
  posts.unshift(post);
  localStorage.setItem('community_posts', JSON.stringify(posts));
  
  // Clear input
  document.getElementById('communityPostText').value = '';
  
  // Show success message
  alert('تم نشر المشاركة بنجاح!');
  
  // Refresh feed (if function exists)
  if (typeof loadCommunityPosts === 'function') {
    loadCommunityPosts();
  }
}

function handleCommunityFileUpload(input, type) {
  const file = input.files[0];
  if (!file) return;
  
  console.log('File uploaded:', file.name, 'Type:', type);
  
  // Simple preview for images
  if (type === 'image') {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById('communityImagePreview');
      if (preview) {
        preview.src = e.target.result;
        preview.style.display = 'block';
      }
    };
    reader.readAsDataURL(file);
  }
  
  // For videos, just show filename for now
  if (type === 'video') {
    alert('رفع الفيديوهات غير متاح حالياً');
  }
}

function clearCommunityUpload() {
  const imagePreview = document.getElementById('communityImagePreview');
  const videoPreview = document.getElementById('communityVideoPreview');
  
  if (imagePreview) {
    imagePreview.style.display = 'none';
    imagePreview.src = '';
  }
  
  if (videoPreview) {
    videoPreview.style.display = 'none';
    videoPreview.src = '';
  }
  
  // Clear file inputs
  const imageInput = document.getElementById('communityPostImage');
  const videoInput = document.getElementById('communityPostVideo');
  
  if (imageInput) imageInput.value = '';
  if (videoInput) videoInput.value = '';
}

// Simple community posts loader
function loadCommunityPosts() {
  const feed = document.getElementById('communityPostsFeed');
  if (!feed) return;
  
  const posts = JSON.parse(localStorage.getItem('community_posts') || '[]');
  
  if (posts.length === 0) {
    feed.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">لا توجد مشاركات بعد</p>';
    return;
  }
  
  let html = '';
  posts.forEach(post => {
    const date = new Date(post.timestamp).toLocaleDateString('ar-EG');
    html += `
      <div class="post-card" style="background: white; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <div class="post-header" style="display: flex; align-items: center; margin-bottom: 1rem;">
          <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=random" 
               style="width: 40px; height: 40px; border-radius: 50%; margin-left: 1rem;">
          <div>
            <div style="font-weight: bold; color: #1a472a;">${post.author}</div>
            <div style="font-size: 0.8rem; color: #666;">${date}</div>
          </div>
        </div>
        <div class="post-content" style="margin-bottom: 1rem; line-height: 1.6;">${post.content}</div>
        <div class="post-actions" style="display: flex; gap: 1rem; align-items: center;">
          <button onclick="likePost(${post.id})" style="background: none; border: 1px solid #ddd; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;">
            ❤ ${post.likes || 0}
          </button>
          <button onclick="commentOnPost(${post.id})" style="background: none; border: 1px solid #ddd; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;">
            💬 تعليق
          </button>
        </div>
      </div>
    `;
  });
  
  feed.innerHTML = html;
}

function likePost(postId) {
  let posts = JSON.parse(localStorage.getItem('community_posts') || '[]');
  const post = posts.find(p => p.id === postId);
  
  if (post) {
    post.likes = (post.likes || 0) + 1;
    localStorage.setItem('community_posts', JSON.stringify(posts));
    loadCommunityPosts(); // Refresh the feed
  }
}

function commentOnPost(postId) {
  const comment = prompt('اكتب تعليقك:');
  if (!comment) return;
  
  let posts = JSON.parse(localStorage.getItem('community_posts') || '[]');
  const post = posts.find(p => p.id === postId);
  
  if (post) {
    if (!post.comments) post.comments = [];
    
    post.comments.push({
      author: localStorage.getItem('ramadanUser') || 'ضيف',
      text: comment,
      timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('community_posts', JSON.stringify(posts));
    loadCommunityPosts(); // Refresh the feed
  }
}
