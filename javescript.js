// Load surahs from JSON file



let surahs = [];



let sheikhs = [];



let currentSelectedReader = null;



let currentSelectedSurah = 1;



let currentSheikhId = null;



let currentSheikhSurahId = null;



let currentSheikhAudioPath = null;







// Load surahs data from JSON



async function loadSurahsFromJSON() {



  try {



    const response = await fetch('surahs.json');



    surahs = await response.json();



  } catch (error) {



    console.error('Error loading surahs:', error);



  }



}







// Configuration



const RAMADAN_2026_START = new Date('2026-02-19'); // رمضان 2026 - أول يوم رمضان اليوم



const DEV_NAME = "جمال طارق";



const DEV_AGE = 17;



const CREATION_DATE = new Date('2026-01-28');







let ramadanDay = 0;



const ramadanTotalDays = 30;



let currentUser = null;



let userAvatar = null;







// Quran verses



const quranVerses = [



  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nشَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ",



  "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",



  "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",



  "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ",



  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ"



];



let currentVerseIndex = 0;







// Azkar counters



let azkarCounters = {};







// Prayer times



const prayerTimes = {



  fajr: { hour: 4, minute: 30 },



  dhuhr: { hour: 12, minute: 15 },



  asr: { hour: 15, minute: 30 },



  maghrib: { hour: 18, minute: 0 },



  isha: { hour: 19, minute: 30 }



};







// Audio URLs



const readerAudioUrls = {



  minshawi: 'اصوات قرءان/002.mp3',



  abdulbasit: 'اصوات قرءان/002 (2).mp3',



  maher: 'اصوات قرءان/002 (1).mp3',



  mishary: 'اصوات قرءان/002 (3).mp3',



  sudais: 'اصوات قرءان/002 (4).mp3',



  masaad: 'اصوات قرءان/أرح سمعك وقلبك بالقرآن  - تلاوة تقشعر لها الأبدان بصوت عبد الرحمن مسعد  _ Abdul Rahman Mossad.mp3'



};







// Initialize



async function init() {



  console.log('🔄 بدء التهيئة...');



  try {



    showDevModal();



    console.log('✅ تم عرض النافذة');







    await loadSurahsFromJSON();



    console.log('✅ تم تحميل السور');







    await loadSheikhsData();



    console.log('✅ تم تحميل بيانات الشيوخ');







    loadUserFromStorage();



    console.log('✅ تم تحميل بيانات المستخدم');







    // تحديث العدادات مرة واحدة



    updateRamadanCountdown();



    console.log('✅ تم تحديث عداد رمضان');







    updatePrayerTimes();



    console.log('✅ تم تحديث أوقات الصلاة');







    loadSurahs();



    console.log('✅ تم تحميل السور في الواجهة');







    setupDropdown();



    console.log('✅ تم إعداد Dropdown للسور');







    loadTodayPrayers();



    console.log('✅ تم تحميل صلوات اليوم');







    // بدء العد التنازلي



    startPrayerCountdown();



    console.log('✅ تم بدء العد التنازلي');







    // set default schedule start date to Ramadan start



    const startInput = document.getElementById('scheduleStartDate');



    if (startInput) {



      startInput.value = RAMADAN_2026_START.toISOString().slice(0, 10);



      startInput.addEventListener('input', updateScheduleStartDisplay);



      updateScheduleStartDisplay();



      console.log('✅ تم ضبط تاريخ بداية الجدول');



    }







    // تحديث العدادات بشكل مستمر



    setInterval(() => {



      updateRamadanCountdown();



    }, 1000);



    console.log('✅ تم بدء مؤقت تحديث رمضان');







    setInterval(loadTodayPrayers, 60 * 1000);



    console.log('✅ تم بدء مؤقت تحديث صلوات اليوم');







    console.log('✅ اكتملت التهيئة بنجاح!');







    // الذهاب للصفحة المطلوبة إن وجدت من index(1).html



    const requestedPage = sessionStorage.getItem('reqPage');



    if (requestedPage) {



      sessionStorage.removeItem('reqPage');



      console.log('📍 الذهاب للصفحة المطلوبة:', requestedPage);



      showPage(requestedPage);



    }



  } catch (err) {



    console.error('❌ خطأ أثناء التهيئة:', err);



    console.error('Stack:', err.stack);



  }



}







// Developer Modal



function showDevModal() {



  const creationDateEl = document.getElementById('creationDate');



  if (creationDateEl) {



    creationDateEl.textContent = CREATION_DATE.toLocaleDateString('ar-EG', {



      year: 'numeric',



      month: 'long',



      day: 'numeric'



    });



  } else {



    console.warn('⚠️ عنصر creationDate غير موجود');



  }



}







function closeDevModal() {



  console.log('closeDevModal function called');



  const modal = document.getElementById('devModal');



  console.log('Modal element:', modal);







  if (modal) {



    modal.classList.add('hidden');



    console.log('Modal hidden class added');



    console.log('Modal classes after adding hidden:', modal.className);



  } else {



    console.error('Modal element not found!');



  }



}







// Menu Toggle



function toggleMenu() {



  const navLinks = document.getElementById('navLinks');



  const menuToggle = document.getElementById('menuToggle');



  navLinks.classList.toggle('active');



  menuToggle.classList.toggle('active');



}







// Ramadan Countdown



function updateRamadanCountdown() {



  try {



    // Use Cairo timezone for accurate Ramadan date calculation



    const cairo = getCairoNowComponents();







    // Calculate using Cairo date key



    const cairoDateKey = cairo.dateKey; // YYYY-MM-DD format



    const ramadanStartKey = RAMADAN_2026_START.toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });







    // Calculate diff in Cairo time



    const [ry, rm, rd] = ramadanStartKey.split('-').map(Number);



    const ramadanStartDate = new Date(ry, rm - 1, rd);







    const [cy, cm, cd] = cairoDateKey.split('-').map(Number);



    const cairoFullDate = new Date(cy, cm - 1, cd);







    const msPerDay = 24 * 60 * 60 * 1000;



    const diffMs = cairoFullDate.getTime() - ramadanStartDate.getTime();







    if (diffMs < 0) {



      // Before Ramadan



      const absMs = Math.abs(diffMs);



      const days = Math.ceil(absMs / msPerDay);







      // Also calculate countdown using current time



      const now = new Date();



      const cairo2 = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Cairo' }));



      const diff = RAMADAN_2026_START - cairo2;







      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));



      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));



      const seconds = Math.floor((diff % (1000 * 60)) / 1000);







      const displayEl = document.getElementById('ramadanCountdownDisplay');



      if (displayEl) displayEl.textContent =



        `${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;







      const msgEl = document.getElementById('ramadanMessage');



      if (msgEl) msgEl.textContent = 'حتى بداية شهر رمضان المبارك';







      const dayEl = document.getElementById('dayNumber');



      if (dayEl) dayEl.textContent = '0';







      const remEl = document.getElementById('remainingDays');



      if (remEl) remEl.textContent = days;







      ramadanDay = 0;



    } else {



      // During or after Ramadan



      const ramadanEndDate = new Date(ry, rm - 1, rd + 30);







      if (cairoFullDate < ramadanEndDate) {



        // During Ramadan



        ramadanDay = Math.floor(diffMs / msPerDay) + 1;







        const titleEl = document.getElementById('ramadanAlertTitle');



        if (titleEl) titleEl.textContent = '🌙 رمضان كريم!';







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



        // After Ramadan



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







// User Management



function loadUserFromStorage() {



  const savedUser = localStorage.getItem('ramadanUser');



  const savedAvatar = localStorage.getItem('ramadanUserAvatar');







  if (savedUser) {



    currentUser = savedUser;



    userAvatar = savedAvatar;



    updateUserUI();



  }



}







function updateUserUI() {



  const userNameEl = document.getElementById('userName');



  const userAvatarEl = document.getElementById('userAvatar');



  const userWelcomeEl = document.getElementById('userWelcome');



  const authBtnEl = document.getElementById('authBtn');







  if (currentUser) {



    if (userNameEl) userNameEl.textContent = currentUser;



    if (userAvatarEl) {

      // Check if avatar is a valid data URL or regular URL

      if (userAvatar && userAvatar.startsWith('data:image/')) {

        // Test if the data URL is valid

        userAvatarEl.onload = function () {

          console.log('Main avatar loaded successfully');

        };

        userAvatarEl.onerror = function () {

          console.warn('Invalid main avatar data URL, using fallback');

          userAvatarEl.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentUser) + '&background=1a472a&color=d4af37&size=100';

        };

        userAvatarEl.src = userAvatar;

      } else if (userAvatar && (userAvatar.startsWith('http') || userAvatar.startsWith('//'))) {

        // Regular URL

        userAvatarEl.src = userAvatar;

      } else {

        // Use fallback avatar

        userAvatarEl.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentUser) + '&background=1a472a&color=d4af37&size=100';

      }

    }



    if (userWelcomeEl) userWelcomeEl.classList.add('show');



  } else {



    if (userWelcomeEl) userWelcomeEl.classList.remove('show');



  }



}



function openLoginModal() { openAuthModal(); }







function closeLoginModal() { closeAuthModal(); }







function login() {



  const username = document.getElementById('username').value;



  const password = document.getElementById('password').value;



  const imageFile = document.getElementById('userImage').files[0];







  if (username && password) {



    currentUser = username;







    if (imageFile) {



      const reader = new FileReader();



      reader.onload = function (e) {



        userAvatar = e.target.result;



        localStorage.setItem('ramadanUser', currentUser);



        localStorage.setItem('ramadanUserAvatar', userAvatar);



        updateUserUI();



        closeLoginModal();



        clearLoginForm();



      };



      reader.readAsDataURL(imageFile);



    } else {



      userAvatar = null;



      localStorage.setItem('ramadanUser', currentUser);



      updateUserUI();



      closeLoginModal();



      clearLoginForm();



    }



  } else {



    alert('الرجاء إدخال الاسم وكلمة المرور');



  }



}







function clearLoginForm() {



  const usernameEl = document.getElementById('username');



  const passwordEl = document.getElementById('password');



  const userImageEl = document.getElementById('userImage');







  if (usernameEl) usernameEl.value = '';



  if (passwordEl) passwordEl.value = '';



  if (userImageEl) userImageEl.value = '';



}







function logout() {



  currentUser = null;



  userAvatar = null;



  localStorage.removeItem('ramadanUser');



  localStorage.removeItem('ramadanUserAvatar');



  document.getElementById('userWelcome').classList.remove('show');



  document.getElementById('authBtn').style.display = 'inline-block';



}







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



  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to current page link
  const activeLink = document.querySelector(`[onclick="showPage('${pageName}')"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  // Update professional sidebar active link
  document.querySelectorAll('.professional-nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to professional sidebar link
  const professionalActiveLink = document.querySelector(`.professional-nav-link[onclick="showPage('${pageName}')"]`);
  if (professionalActiveLink) {
    professionalActiveLink.classList.add('active');
  }

}
// Prayer Times

function updatePrayerTimes() {

  try {

    const additionalMinutes = ramadanDay > 0 ? ramadanDay - 1 : 0;

    // Maghrib increases by 1 minute per day

    const maghribMinutes = prayerTimes.maghrib.minute + additionalMinutes;

    const maghribHours = prayerTimes.maghrib.hour + Math.floor(maghribMinutes / 60);

    const maghribMins = maghribMinutes % 60;







    // Fajr decreases by 1 minute per day



    const fajrMinutes = prayerTimes.fajr.minute - additionalMinutes;



    const fajrHours = prayerTimes.fajr.hour + Math.floor(fajrMinutes / 60);



    const fajrMins = ((fajrMinutes % 60) + 60) % 60;







    // Update display



    const fajrEl = document.getElementById('fajrTime');



    const dhuhrEl = document.getElementById('dhuhrTime');



    const asrEl = document.getElementById('asrTime');



    const maghribEl = document.getElementById('maghribTime');



    const ishaEl = document.getElementById('ishaTime');







    if (fajrEl) fajrEl.textContent =



      ('0' + (fajrHours % 24)).slice(-2) + ':' + ('0' + fajrMins).slice(-2);



    if (dhuhrEl) dhuhrEl.textContent =



      ('0' + prayerTimes.dhuhr.hour).slice(-2) + ':' + ('0' + prayerTimes.dhuhr.minute).slice(-2);



    if (asrEl) asrEl.textContent =



      ('0' + prayerTimes.asr.hour).slice(-2) + ':' + ('0' + prayerTimes.asr.minute).slice(-2);



    if (maghribEl) maghribEl.textContent =



      ('0' + (maghribHours % 24)).slice(-2) + ':' + ('0' + maghribMins).slice(-2);



    if (ishaEl) ishaEl.textContent =



      ('0' + prayerTimes.isha.hour).slice(-2) + ':' + ('0' + prayerTimes.isha.minute).slice(-2);



  } catch (err) {



    console.error('❌ خطأ في updatePrayerTimes:', err);



  }



}







function startPrayerCountdown() {



  console.log('🔄 بدء العد التنازلي للصلوات');







  // تحديث فوري



  try {



    updatePrayerTimes();



    console.log('✅ تم تحديث أوقات الصلاة');







    // التحقق من العناصر



    const timerEl = document.getElementById('countdownTimer');



    const fajrEl = document.getElementById('fajrCountdown');



    console.log('📍 العناصر:', {



      timerEl: !!timerEl,



      fajrEl: !!fajrEl,



      countdownVisible: timerEl ? window.getComputedStyle(timerEl).display : 'N/A'



    });







    updateCountdown();



    console.log('✅ تم تحديث العد التنازلي الأول');



  } catch (err) {



    console.error('❌ خطأ في التحديث الأول:', err);



  }







  // ثم تحديث كل ثانية



  const intervalId = setInterval(() => {



    try {



      updatePrayerTimes();



      updateCountdown();



    } catch (err) {



      console.error('❌ خطأ في تحديث العد التنازلي:', err);



    }



  }, 1000);







  console.log('⏱️ تم بدء المؤقت بـ ID:', intervalId);



}







function updateCountdown() {



  try {



    // Use Cairo local time to compute accurate deltas



    const cairo = getCairoNowComponents();







    if (!cairo) {



      console.warn('⚠️ تحذير: لم نتمكن من الحصول على وقت القاهرة');



      return;



    }







    const currentTimeInSeconds = cairo.hours * 3600 + cairo.minutes * 60 + cairo.seconds;



    console.log('⏰ الوقت الحالي (القاهرة):', cairo.hours + ':' + String(cairo.minutes).padStart(2, '0') + ':' + String(cairo.seconds).padStart(2, '0'));







    const prayersList = [



      { id: 'fajr', name: 'الفجر', timeStr: (document.getElementById('fajrTime') || {}).textContent || '04:30' },



      { id: 'dhuhr', name: 'الظهر', timeStr: (document.getElementById('dhuhrTime') || {}).textContent || '12:15' },



      { id: 'asr', name: 'العصر', timeStr: (document.getElementById('asrTime') || {}).textContent || '15:30' },



      { id: 'maghrib', name: 'المغرب', timeStr: (document.getElementById('maghribTime') || {}).textContent || '18:00' },



      { id: 'isha', name: 'العشاء', timeStr: (document.getElementById('ishaTime') || {}).textContent || '19:30' }



    ];







    console.log('📋 أوقات الصلاة المقروءة:', prayersList.map(p => p.name + ' = ' + p.timeStr).join(', '));







    let arrived = false;



    let arrivingPrayer = null;







    // Update per-prayer countdowns



    for (let prayer of prayersList) {



      // parse HH:MM



      const [ph, pm] = prayer.timeStr.split(':').map(s => parseInt(s, 10));



      if (isNaN(ph) || isNaN(pm)) {



        console.warn('⚠️ لم نتمكن من قراءة وقت ' + prayer.name + ':', prayer.timeStr);



        continue;



      }



      let prayerSec = ph * 3600 + pm * 60;



      let raw = prayerSec - currentTimeInSeconds; // can be negative if passed today



      let delta = raw;



      if (delta <= 0) delta += 24 * 3600; // next day occurrence







      // detect arrival (within next 5 seconds)



      if (raw >= 0 && raw <= 5) {



        arrived = true;



        arrivingPrayer = prayer;



      }







      // Update per-prayer countdown element (HH:MM:SS)



      const el = document.getElementById(prayer.id + 'Countdown');



      if (el) {



        el.textContent = formatSecondsToHHMMSS(delta);



      } else {



        console.warn('⚠️ العنصر ' + prayer.id + 'Countdown غير موجود');



      }







      // Update short human-friendly remaining text (hours/minutes)



      const shortEl = document.getElementById(prayer.id + 'Short');



      if (shortEl) {



        const shortText = formatRemainingShort(delta);



        shortEl.textContent = shortText.text;



        shortEl.classList.remove('now', 'soon');



        if (shortText.state === 'now') shortEl.classList.add('now');



        if (shortText.state === 'soon') shortEl.classList.add('soon');



      } else {



        console.warn('⚠️ العنصر ' + prayer.id + 'Short غير موجود');



      }



    }







    // Find next prayer: find first prayer after current time today, else tomorrow's first



    let nextPrayer = null;



    let nextDelta = 24 * 3600;







    for (let prayer of prayersList) {



      const [ph, pm] = prayer.timeStr.split(':').map(s => parseInt(s, 10));



      if (isNaN(ph) || isNaN(pm)) continue;



      let prayerSec = ph * 3600 + pm * 60;



      let raw = prayerSec - currentTimeInSeconds;







      // If prayer is still ahead today, prefer it



      if (raw > 0 && raw < nextDelta) {



        nextDelta = raw;



        nextPrayer = prayer;



      }



    }







    // If no prayer today, take first prayer (Fajr) for tomorrow



    if (!nextPrayer && prayersList.length > 0) {



      const [ph, pm] = prayersList[0].timeStr.split(':').map(s => parseInt(s, 10));



      if (!isNaN(ph) && !isNaN(pm)) {



        let prayerSec = ph * 3600 + pm * 60;



        nextDelta = (24 * 3600) - currentTimeInSeconds + prayerSec;



        nextPrayer = prayersList[0];



      }



    }







    console.log('🎯 الصلاة القادمة:', nextPrayer ? nextPrayer.name : 'لا توجد', 'الباقي:', formatSecondsToHHMMSS(nextDelta));







    // Update main countdown and next prayer name and indicators



    const timerEl = document.getElementById('countdownTimer');



    const nextPrayerNameEl = document.getElementById('nextPrayerName');



    const nextRemainingEl = document.getElementById('nextPrayerRemaining');







    if (timerEl) {



      timerEl.classList.remove('prayer-now', 'prayer-soon');







      if (arrived && arrivingPrayer) {



        timerEl.textContent = 'الصلاة الآن';



        timerEl.classList.add('prayer-now');



        if (nextPrayerNameEl) nextPrayerNameEl.textContent = 'جاء وقت صلاة ' + arrivingPrayer.name + ' الآن';



        if (nextRemainingEl) nextRemainingEl.textContent = 'باقي: 0 ساعة 0 دقيقة';



      } else {



        if (nextDelta <= 60) timerEl.classList.add('prayer-soon');



        timerEl.textContent = formatSecondsToHHMMSS(nextDelta);



        if (nextPrayer && nextPrayerNameEl) nextPrayerNameEl.textContent = 'صلاة ' + nextPrayer.name;



        if (nextRemainingEl) nextRemainingEl.textContent = formatRemainingShortText(nextDelta);



      }



    } else {



      console.error('❌ العنصر countdownTimer غير موجود في الصفحة!');



    }



  } catch (err) {



    console.error('❌ خطأ في updateCountdown:', err);



    console.error('Stack:', err.stack);



  }



}







function formatSecondsToHHMMSS(totalSeconds) {



  const hours = Math.floor(totalSeconds / 3600);



  const minutes = Math.floor((totalSeconds % 3600) / 60);



  const seconds = totalSeconds % 60;



  return (hours < 10 ? '0' + hours : hours) + ':' +



    (minutes < 10 ? '0' + minutes : minutes) + ':' +



    (seconds < 10 ? '0' + seconds : seconds);



}







function formatRemainingShort(totalSeconds) {



  // returns { text: 'باقي: X ساعة Y دقيقة', state: 'normal'|'soon'|'now' }



  if (totalSeconds <= 5) return { text: 'الآن', state: 'now' };



  if (totalSeconds < 60) return { text: `باقي: ${totalSeconds} ثانية`, state: 'soon' };



  const hours = Math.floor(totalSeconds / 3600);



  const minutes = Math.floor((totalSeconds % 3600) / 60);



  let txt = 'باقي: ';



  if (hours > 0) txt += `${hours} ساعة` + (minutes > 0 ? ` ${minutes} دقيقة` : '');



  else txt += `${minutes} دقيقة`;



  let state = 'normal';



  if (totalSeconds < 3600) state = 'soon';



  return { text: txt, state };



}







function formatRemainingShortText(totalSeconds) {



  const r = formatRemainingShort(totalSeconds);



  return (r.state === 'now') ? 'الآن' : r.text;



}







// --- Prayer tracking and schedule generation ---



function getDateKey(date) {



  // Return YYYY-MM-DD using Cairo timezone reliably



  return new Date(date).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });



}







function getCairoNowComponents() {



  // Returns {hours, minutes, seconds, dateKey}



  try {



    const now = new Date();



    const timeStr = now.toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour12: false }); // HH:MM:SS



    const [hh, mm, ss] = timeStr.split(':').map(s => parseInt(s, 10));



    const dateKey = now.toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });







    // Validate values



    if (isNaN(hh) || isNaN(mm) || isNaN(ss)) {



      console.warn('⚠️ تحذير: قيم غير صحيحة من getCairoNowComponents:', { hh, mm, ss, timeStr });



      const localNow = new Date();



      const localTime = {



        hours: localNow.getHours(),



        minutes: localNow.getMinutes(),



        seconds: localNow.getSeconds(),



        dateKey: localNow.toLocaleDateString('en-CA')



      };



      console.warn('⚠️ استخدام الوقت المحلي بدلاً من وقت القاهرة:', localTime);



      return localTime;



    }







    const result = { hours: hh, minutes: mm, seconds: ss, dateKey };



    console.log('✅ وقت القاهرة:', result);



    return result;



  } catch (err) {



    console.error('❌ خطأ في getCairoNowComponents:', err);



    const fallback = {



      hours: new Date().getHours(),



      minutes: new Date().getMinutes(),



      seconds: new Date().getSeconds(),



      dateKey: new Date().toLocaleDateString('en-CA')



    };



    console.warn('⚠️ استخدام الوقت المحلي (fallback):', fallback);



    return fallback;



  }



}







function loadPrayerStatus(dateKey) {



  const raw = localStorage.getItem('prayers_' + dateKey);



  if (!raw) return { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };



  try { return JSON.parse(raw); } catch { return { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false }; }



}







function savePrayerStatus(dateKey, status) {



  localStorage.setItem('prayers_' + dateKey, JSON.stringify(status));



}







function togglePrayerDone(prayerId) {



  const now = new Date();



  const key = getDateKey(now);



  const status = loadPrayerStatus(key);



  status[prayerId] = !status[prayerId];



  savePrayerStatus(key, status);



  console.log('✅ تم تحديث الصلاة:', prayerId, '=', status[prayerId], '| التاريخ:', key);



  // update checkbox UI (in case called programmatically)



  const cb = document.getElementById(prayerId + 'Done');



  if (cb) cb.checked = !!status[prayerId];



  updateTodayPrayedCount();



}







function loadTodayPrayers() {



  const now = new Date();



  const key = getDateKey(now);



  const status = loadPrayerStatus(key);



  console.log('📖 تحميل حالة الصلوات لليوم:', key, status);



  ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(id => {



    const cb = document.getElementById(id + 'Done');



    if (cb) cb.checked = !!status[id];



  });



  updateTodayPrayedCount();



}







function updateTodayPrayedCount() {



  const now = new Date();



  const key = getDateKey(now);



  const status = loadPrayerStatus(key);



  const count = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].reduce((s, id) => s + (status[id] ? 1 : 0), 0);



  console.log('📊 عدد الصلوات:', count, '| الحالة:', status);



  const el = document.getElementById('todayPrayedCount');



  if (el) {



    el.textContent = count;



    console.log('✅ تم تحديث العداد:', count);



  } else {



    console.warn('⚠️ لم يتم العثور على عنصر todayPrayedCount');



  }



}







function markAllDoneToday() {



  const now = new Date();



  const key = getDateKey(now);



  const all = { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };



  savePrayerStatus(key, all);



  loadTodayPrayers();



}







function clearTodayStatus() {



  const now = new Date();



  const key = getDateKey(now);



  savePrayerStatus(key, { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false });



  loadTodayPrayers();



}







function computePrayerTimesForDay(dayIndex) {



  // Apply same shifting logic as existing updatePrayerTimes: additionalMinutes = dayIndex



  const additionalMinutes = Math.max(0, dayIndex);







  // copy base times



  const base = JSON.parse(JSON.stringify(prayerTimes));







  // maghrib adds minutes, fajr subtracts minutes



  const mag = new Date();



  mag.setHours(base.maghrib.hour, base.maghrib.minute + additionalMinutes, 0, 0);







  const faj = new Date();



  faj.setHours(base.fajr.hour, base.fajr.minute - additionalMinutes, 0, 0);







  function fmt(d) { return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }







  return {



    fajr: fmt(faj),



    dhuhr: ('0' + base.dhuhr.hour).slice(-2) + ':' + ('0' + base.dhuhr.minute).slice(-2),



    asr: ('0' + base.asr.hour).slice(-2) + ':' + ('0' + base.asr.minute).slice(-2),



    maghrib: fmt(mag),



    isha: ('0' + base.isha.hour).slice(-2) + ':' + ('0' + base.isha.minute).slice(-2)



  };



}







function renderPrayerSchedule() {



  const startInput = document.getElementById('scheduleStartDate');



  const daysInput = document.getElementById('scheduleDays');



  const container = document.getElementById('prayerScheduleContainer');



  const tableDiv = document.getElementById('prayerScheduleTable');







  if (!startInput || !daysInput || !tableDiv) return;



  const startVal = startInput.value;



  const days = parseInt(daysInput.value) || 30;



  if (!startVal) { alert('اختر تاريخ بداية الجدول'); return; }







  const startDate = new Date(startVal + 'T00:00:00');



  const rows = [];



  for (let i = 0; i < days; i++) {



    const d = new Date(startDate);



    d.setDate(startDate.getDate() + i);



    // Use Cairo date key for display



    const key = new Date(d).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });



    const times = computePrayerTimesForDay(i);



    rows.push({ date: key, times });



  }







  // Build table with clickable rows



  let html = '<table class="prayer-schedule-table"><thead><tr><th>التاريخ</th><th>الفجر</th><th>الظهر</th><th>العصر</th><th>المغرب</th><th>العشاء</th></tr></thead><tbody>';



  rows.forEach(r => {



    html += `<tr class="clickable-row" onclick="showDayPrayers('${r.date}','${r.times.fajr}','${r.times.dhuhr}','${r.times.asr}','${r.times.maghrib}','${r.times.isha}')"><td>${r.date}</td><td>${r.times.fajr}</td><td>${r.times.dhuhr}</td><td>${r.times.asr}</td><td>${r.times.maghrib}</td><td>${r.times.isha}</td></tr>`;



  });



  html += '</tbody></table>';







  tableDiv.innerHTML = html;



  container.style.display = 'block';







  // Update the start date display to MM/DD/YYYY for clarity



  updateScheduleStartDisplay();



}







function updateScheduleStartDisplay() {



  const el = document.getElementById('scheduleStartDate');



  const disp = document.getElementById('scheduleStartDisplay');



  if (!el || !disp) return;



  if (!el.value) { disp.textContent = 'مثال: MM/DD/YYYY'; return; }



  const d = new Date(el.value + 'T00:00:00');



  const mm = ('0' + (d.getMonth() + 1)).slice(-2);



  const dd = ('0' + d.getDate()).slice(-2);



  const yyyy = d.getFullYear();



  disp.textContent = `مثال: ${mm}/${dd}/${yyyy}`;



}







function showDayPrayers(dateStr, fajr, dhuhr, asr, maghrib, isha) {



  const msg = `مواعيد الصلاة ليوم ${dateStr}:\n\nالفجر: ${fajr}\nالظهر: ${dhuhr}\nالعصر: ${asr}\nالمغرب: ${maghrib}\nالعشاء: ${isha}`;



  alert(msg);



}











// Quran



function nextAyah() {



  currentVerseIndex = (currentVerseIndex + 1) % quranVerses.length;



  const quranTextEl = document.getElementById('quranText');



  if (quranTextEl) quranTextEl.innerHTML = quranVerses[currentVerseIndex].replace(/\n/g, '<br>');



}







function previousAyah() {



  currentVerseIndex = (currentVerseIndex - 1 + quranVerses.length) % quranVerses.length;



  const quranTextEl = document.getElementById('quranText');



  if (quranTextEl) quranTextEl.innerHTML = quranVerses[currentVerseIndex].replace(/\n/g, '<br>');



}











function loadSurahs() {



  const surahList = document.getElementById('surahList');



  if (!surahList) {



    console.warn('⚠️ عنصر surahList غير موجود');



    return;



  }



  surahList.innerHTML = '';



  surahs.forEach(surah => {



    const card = document.createElement('div');



    // استخدام SVG بدلاً من placeholder خارجي



    const svgString = `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='380'><defs><linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%231a472a;stop-opacity:1' /><stop offset='100%' style='stop-color:%230d2315;stop-opacity:1' /></linearGradient></defs><rect width='280' height='380' fill='url(%23grad)'/><circle cx='140' cy='100' r='40' fill='%23d4af37' opacity='0.3'/><text x='140' y='200' font-family='Arial, sans-serif' font-size='20' font-weight='bold' fill='%23d4af37' text-anchor='middle' word-spacing='9999px'>${surah.name}</text><text x='140' y='260' font-family='Arial, sans-serif' font-size='14' fill='%23a89860' text-anchor='middle'>${surah.verses} آية</text><line x1='40' y1='300' x2='240' y2='300' stroke='%23d4af37' stroke-width='1' opacity='0.5'/><text x='140' y='330' font-family='Arial, sans-serif' font-size='12' fill='%23888' text-anchor='middle'>${surah.type}</text></svg>`;



    const coverUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);



    card.className = 'surah-card small';



    card.innerHTML = `



                    <img class="surah-cover" src="${coverUrl}" alt="سورة ${surah.name}" onclick="event.stopPropagation(); openSurahDetails(${surah.number})">



                    <div class="surah-number">${surah.number}</div>



                    <div class="surah-name">${surah.name}</div>



                    <div class="surah-info">${surah.verses} آية</div>



                    <div class="surah-revelation">${surah.type}</div>



                    <div class="surah-info" style="margin-top: 0.5rem; font-size: 0.85rem;">${surah.revelation}</div>



                `;







    card.onclick = () => {



      openSurahDetails(surah.number);



    };



    surahList.appendChild(card);



  });



}







function openSurahDetails(surahNumber) {



  const surah = surahs.find(s => s.number === surahNumber);



  if (surah) {



    alert(`سورة ${surah.name}\n\n📖 رقم السورة: ${surah.number}\n📝 عدد الآيات: ${surah.verses}\n🏷️ النوع: ${surah.type}\n📍 مكان النزول: ${surah.revelation}\n\nاضغط على الصورة لعرضها بالكامل`);



  }



}







// Audio Player



function playReader(reader, name) {



  const audioPlayer = document.getElementById('audioPlayer');



  const audio = document.getElementById('quranAudio');



  const currentReaderEl = document.getElementById('currentReader');







  audio.src = readerAudioUrls[reader];



  currentReaderEl.textContent = name;



  audioPlayer.classList.add('active');



  audio.play();



}







// Image Modal



function openImage(src) {



  const modalImageEl = document.getElementById('modalImage');



  const imageModalEl = document.getElementById('imageModal');



  if (modalImageEl) modalImageEl.src = src;



  if (imageModalEl) imageModalEl.classList.add('active');



}







function closeImageModal() {



  document.getElementById('imageModal').classList.remove('active');



}







// Azkar



function showAzkarSection(section) {



  document.getElementById('azkarCategories').classList.remove('active');



  document.querySelectorAll('.azkar-section-content').forEach(el => {



    if (el.id !== 'azkarCategories') el.classList.remove('active');



  });



  document.getElementById(section + 'Azkar').classList.add('active');



}







function backToAzkarCategories() {



  document.querySelectorAll('.azkar-section-content').forEach(el => el.classList.remove('active'));



  document.getElementById('azkarCategories').classList.add('active');



}







function incrementAzkarCounter(category, id, max = 10, event = window.event) {



  const key = category + id;



  if (!azkarCounters[key]) azkarCounters[key] = 0;







  if (azkarCounters[key] < max) {



    azkarCounters[key]++;



    document.getElementById(category + id).textContent = azkarCounters[key];







    // Add progress bar update



    const progressBar = document.getElementById('progress-' + category + '-' + id);



    if (progressBar) {



      const percentage = (azkarCounters[key] / max) * 100;



      progressBar.style.width = percentage + '%';



    }







    // Show completion message when done



    if (azkarCounters[key] === max) {



      if (event && event.target) {



        event.target.disabled = true;



        event.target.textContent = '✓ اكتمل';



        event.target.style.backgroundColor = '#28a745';



      }



      document.getElementById('complete-' + category + '-' + id).classList.add('show');







      // Save to localStorage



      localStorage.setItem('azkar_' + key, azkarCounters[key]);







      // Show completion notification



      showCompletionNotification(category, id);



    } else {



      // Save current progress



      localStorage.setItem('azkar_' + key, azkarCounters[key]);



    }



  }



}







// Load saved counters from localStorage



function loadAzkarCounters() {



  const savedCounters = {};



  for (let i = 0; i < localStorage.length; i++) {



    const key = localStorage.key(i);



    if (key.startsWith('azkar_')) {



      const counterKey = key.replace('azkar_', '');



      savedCounters[counterKey] = parseInt(localStorage.getItem(key));



    }



  }



  return savedCounters;



}







// Show completion notification



function showCompletionNotification(category, id) {



  const notification = document.createElement('div');



  notification.className = 'completion-notification';







  document.body.appendChild(notification);







  setTimeout(() => {



    notification.remove();



  }, 5000);



}







// Reset all counters



function resetAllAzkarCounters() {



  if (confirm('هل أنت متأكد من إعادة تعيين جميع العدادات؟')) {



    // Clear localStorage



    for (let i = 0; i < localStorage.length; i++) {



      const key = localStorage.key(i);



      if (key.startsWith('azkar_')) {



        localStorage.removeItem(key);



      }



    }







    // Reset counters object



    Object.keys(azkarCounters).forEach(key => delete azkarCounters[key]);







    // Reset UI



    document.querySelectorAll('.counter-display span').forEach(span => {



      span.textContent = '0';



    });







    document.querySelectorAll('.zikr-btn').forEach(btn => {



      btn.disabled = false;



      btn.textContent = 'سبح';



      btn.style.backgroundColor = '';



    });







    document.querySelectorAll('.completed-message').forEach(msg => {



      msg.classList.remove('show');



    });







    document.querySelectorAll('.progress-bar').forEach(bar => {



      bar.style.width = '0%';



    });



  }



}





// Initialize on DOM ready



document.addEventListener('DOMContentLoaded', async function () {



  console.log(' ========== DOMContentLoaded تم تحميل الـ DOM بنجاح ==========');



  console.log('⏰ الوقت:', new Date().toLocaleTimeString());



  // Update Daily Content for main page

  checkAndUpdateDailyVerse();



  try {



    azkarCounters = loadAzkarCounters();



    console.log('✅ تم تحميل عدادات الأذكار');







    console.log('🚀 سيتم الآن استدعاء init()...');



    await init();

    console.log('🎉 اكتملت init() بنجاح!');

    // Show community page as default
    showPage('community');

    // Initialize professional sidebar active state
    document.querySelectorAll('.professional-nav-link').forEach(link => {
      link.classList.remove('active');
    });
    
    const communityProfessionalLink = document.querySelector('.professional-nav-link[onclick="showPage(\'community\')"]');
    if (communityProfessionalLink) {
      communityProfessionalLink.classList.add('active');
    }

  } catch (err) {

    console.error('❌ خطأ في DOMContentLoaded:', err);

    console.error('Stack:', err.stack);

  }

});







// Load surahs for dropdown



let surahSelect = null;



let quranContainer = null;







// Initialize dropdown elements



function initDropdownElements() {



  surahSelect = document.getElementById('surahSelect');



  quranContainer = document.getElementById('quranContainer');



}







// Load surahs from API for dropdown



async function loadSurahsForDropdown() {



  try {



    // Initialize elements if not already done



    if (!surahSelect || !quranContainer) {



      initDropdownElements();



    }







    if (!surahSelect) {



      console.warn('⚠️ عنصر surahSelect غير موجود');



      return;



    }







    const response = await fetch('https://api.alquran.cloud/v1/surah');



    const data = await response.json();



    const surahs = data.data;







    surahs.forEach(surah => {



      const option = document.createElement('option');



      option.value = surah.number;



      option.textContent = `${surah.number}. ${surah.name}`;



      surahSelect.appendChild(option);



    });



  } catch (error) {



    if (quranContainer) {



      quranContainer.innerHTML = "حدث خطأ في تحميل قائمة السور.";



    }



    console.error('❌ خطأ في loadSurahsForDropdown:', error);



  }



}







// حالة التسبيح



let tasbihState = {



  count: 0,



  target: 33,



  text: 'سبحان الله'



};







// التسبيح الإلكتروني



function incrementTasbih() {



  if (tasbihState.count < tasbihState.target) {



    tasbihState.count++;



    const tasbihCountEl = document.getElementById('tasbihCount');



    if (tasbihCountEl) tasbihCountEl.textContent = tasbihState.count;







    if (tasbihState.count === tasbihState.target) {



      showNotification('بارك الله فيك! أتممت التسبيح 🎉', 'success');



      setTimeout(() => {



        if (confirm('هل تريد البدء من جديد؟')) {



          resetTasbih();



        }



      }, 1000);



    }



  }



}







function resetTasbih() {



  tasbihState.count = 0;



  const tasbihCountEl = document.getElementById('tasbihCount');



  if (tasbihCountEl) tasbihCountEl.textContent = '0';



}







function setTasbihPreset(text, target) {



  tasbihState.text = text;



  tasbihState.target = target;



  tasbihState.count = 0;







  const tasbihTextEl = document.getElementById('tasbihText');



  const tasbihTargetEl = document.getElementById('tasbihTarget');



  const tasbihCountEl = document.getElementById('tasbihCount');







  if (tasbihTextEl) tasbihTextEl.textContent = text;



  if (tasbihTargetEl) tasbihTargetEl.textContent = target;



  if (tasbihCountEl) tasbihCountEl.textContent = '0';



}







function setCustomTasbih() {



  const text = document.getElementById('customTasbih').value.trim();



  const target = parseInt(document.getElementById('customTarget').value) || 33;







  if (!text) {



    alert('الرجاء إدخال نص الذكر');



    return;



  }







  setTasbihPreset(text, target);



  showNotification('تم تعيين الذكر المخصص', 'success');



}











// 2. جلب محتوى السورة المختارة



async function getSurahContent(number) {



  quranContainer.innerHTML = "جاري التحميل...";



  try {



    const response = await fetch(`https://api.alquran.cloud/v1/surah/${number}`);



    const data = await response.json();



    const ayahs = data.data.ayahs;







    let html = '';



    ayahs.forEach(ayah => {



      html += `<span class="ayah">${ayah.text} <span class="ayah-num">(${ayah.numberInSurah})</span></span>`;



    });







    quranContainer.innerHTML = html;



  } catch (error) {



    quranContainer.innerHTML = "تعذر جلب نص السورة.";



  }



}







// Setup dropdown when DOM is ready



function setupDropdown() {



  initDropdownElements();



  if (surahSelect) {



    surahSelect.addEventListener('change', (e) => {



      if (e.target.value) {



        getSurahContent(e.target.value);



      }



    });



    loadSurahsForDropdown();



  } else {



    console.warn('⚠️ عنصر surahSelect غير موجود');



  }



}



loadSurahs();







// ===== نظام تفاصيل الشيوخ =====







// تحميل بيانات الشيوخ من JSON



async function loadSheikhsData() {



  try {



    console.log('جاري تحميل بيانات الشيوخ...');



    const response = await fetch('sheikhs.json');







    if (!response.ok) {



      throw new Error('فشل تحميل الملف: ' + response.statusText);



    }







    sheikhs = await response.json();



    console.log('تم تحميل الشيوخ بنجاح:', sheikhs.length, 'شيخ');



    return sheikhs;



  } catch (error) {



    console.error('خطأ في تحميل الشيوخ:', error);



    alert('⚠️ فشل تحميل بيانات الشيوخ: ' + error.message);



    return [];



  }



}







// فتح صفحة تفاصيل الشيخ



async function openSheikhDetails(sheikhId) {



  try {



    console.log('🔔 استدعاء openSheikhDetails برقم الشيخ:', sheikhId);







    // تحميل بيانات الشيوخ إذا لم تكن محملة



    if (!sheikhs || sheikhs.length === 0) {



      console.log('تحميل بيانات الشيوخ...');



      sheikhs = await loadSheikhsData();



      console.log('تم تحميل الشيوخ:', sheikhs);



    }







    const sheikh = sheikhs.find(s => s.id === sheikhId);



    if (!sheikh) {



      console.error('لم يتم العثور على الشيخ برقم:', sheikhId);



      console.log('الشيوخ المتاحة:', sheikhs);



      alert('⚠️ لم يتم العثور على بيانات الشيخ');



      return;



    }







    console.log('✅ وجدنا الشيخ:', sheikh.name);



    currentSheikhId = sheikhId;



    currentSheikhAudioPath = null;







    // تحديث معلومات الشيخ



    try {



      const sheikhNameEl = document.getElementById('sheikhName');



      const sheikhImageEl = document.getElementById('sheikhImage');



      const sheikhBioEl = document.getElementById('sheikhBio');



      const sheikhBirthPlaceEl = document.getElementById('sheikhBirthPlace');



      const sheikhBirthDateEl = document.getElementById('sheikhBirthDate');



      const sheikhDeathDateEl = document.getElementById('sheikhDeathDate');



      const deathDateContainerEl = document.getElementById('deathDateContainer');







      if (!sheikhNameEl || !sheikhImageEl || !sheikhBioEl) {



        throw new Error('بعض عناصر HTML مفقودة');



      }







      sheikhNameEl.textContent = sheikh.name;



      sheikhImageEl.src = sheikh.image;



      sheikhBioEl.textContent = sheikh.bio;



      sheikhBirthPlaceEl.textContent = sheikh.birthPlace;







      // تنسيق تاريخ الميلاد



      const birthDate = new Date(sheikh.birthDate);



      sheikhBirthDateEl.textContent =



        `وُلد: ${birthDate.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}`;







      // تاريخ الوفاة (إن وجد)



      if (sheikh.deathDate) {



        const deathDate = new Date(sheikh.deathDate);



        sheikhDeathDateEl.textContent =



          `توفي: ${deathDate.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}`;



        if (deathDateContainerEl) deathDateContainerEl.style.display = 'inline-block';



      } else {



        if (deathDateContainerEl) deathDateContainerEl.style.display = 'none';



      }







      console.log('✅ تم تحديث معلومات الشيخ');



    } catch (error) {



      console.error('❌ خطأ في تحديث معلومات الشيخ:', error);



      throw error;



    }







    // عرض السور للشيخ



    try {



      console.log('جاري عرض السور...');



      await renderSheikhSurahs(sheikh);



      console.log('✅ تم عرض السور');



    } catch (error) {



      console.error('❌ خطأ في عرض السور:', error);



      throw error;



    }







    // الذهاب إلى الصفحة



    try {



      console.log('جاري الانتقال إلى صفحة sheikhDetailsPage');



      showPage('sheikhDetails');



      console.log('✅ تم الانتقال للصفحة');



    } catch (error) {



      console.error('❌ خطأ في التنقل:', error);



      throw error;



    }



  } catch (error) {



    console.error('❌ خطأ عام في openSheikhDetails:', error.message);



    alert('⚠️ حدث خطأ: ' + error.message);



  }



}







// عرض السور الخاصة بالشيخ (يدعم ملفات manifest)



async function renderSheikhSurahs(sheikh) {



  console.log('عرض سور الشيخ:', sheikh.name);







  const list = document.getElementById('sheikhSurahsList');



  if (!list) {



    console.error('لم يتم العثور على عنصر sheikhSurahsList');



    return;



  }







  list.innerHTML = '';







  if (!surahs || surahs.length === 0) {



    console.error('لا توجد سور محملة');



    return;



  }







  console.log('عدد السور:', surahs.length);







  // حاول تحميل ملف المانيفست للشيخ



  let manifest = null;



  try {



    const mResp = await fetch(`manifests/${encodeURIComponent(sheikh.folder)}.json`);



    if (mResp.ok) {



      manifest = await mResp.json();



      console.log('تم تحميل المانيفست للشيخ:', sheikh.folder);



    } else {



      console.log('لا توجد مانيفست للشيخ:', sheikh.folder);



    }



  } catch (err) {



    console.warn('خطأ في جلب المانيفست:', err);



  }







  surahs.forEach(surah => {



    const entry = manifest ? manifest.find(m => m.number === surah.number) : null;



    const exists = entry ? !!entry.exists : false;



    const audioPath = entry ? entry.path : `اصوات قرءان/${sheikh.folder}/${String(surah.number).padStart(3, '0')}.mp3`;



    const disabledAttr = exists ? '' : 'disabled';



    const missingNote = exists ? '' : '<div class="missing-note">غير متوفر</div>';







    const card = document.createElement('div');



    card.className = 'surah-card-sheikh';



    card.innerHTML = `



      <div class="surah-number-badge">${surah.number}</div>



      <div class="surah-details">



        <div class="surah-name">${surah.name}</div>



        <div class="surah-meta">${surah.verses} آية • ${surah.type}</div>



      </div>



      <button class="play-btn-sheikh" onclick="playSheikhSurah(${surah.number}, '${surah.name}', ${sheikh.id}, '${audioPath.replace(/'/g, "\\'")}')" ${disabledAttr}>



        ▶️ استمع



      </button>



      ${missingNote}



    `;



    list.appendChild(card);



  });







  console.log('تم عرض السور بنجاح');



}







// تشغيل سورة للشيخ (يدعم مسار من المانيفست)



function playSheikhSurah(surahNumber, surahName, sheikhId, audioPathFromManifest) {



  const sheikh = sheikhs.find(s => s.id === sheikhId);



  if (!sheikh) return;







  currentSheikhSurahId = surahNumber;







  // تحديث معلومات السورة



  const currentSheikhSurahEl = document.getElementById('currentSheikhSurah');



  if (currentSheikhSurahEl) {



    currentSheikhSurahEl.textContent = `${surahName} - بصوت الشيخ ${sheikh.shortName}`;



  }







  // تحديث مصدر الصوت



  const audio = document.getElementById('sheikhAudio');



  let audioPath = audioPathFromManifest;



  if (!audioPath) {



    const surahNumberPadded = String(surahNumber).padStart(3, '0');



    audioPath = `اصوات قرءان/${sheikh.folder}/${surahNumberPadded}.mp3`;



  }







  currentSheikhAudioPath = audioPath;



  audio.src = audioPath;







  // عرض مشغل الصوت



  document.getElementById('sheikhAudioPlayer').style.display = 'block';







  // تشغيل الصوت



  audio.play().catch(err => {



    console.error('خطأ في التشغيل:', err);



    alert('⚠️ لم يتم العثور على الملف الصوتي\n' + audioPath);



  });



}







// تحميل سورة الشيخ



function downloadSheikhSurah() {



  if (!currentSheikhSurahId || !currentSheikhId) {



    alert('اختر سورة أولاً');



    return;



  }







  const sheikh = sheikhs.find(s => s.id === currentSheikhId);



  const surah = surahs.find(s => s.number === currentSheikhSurahId);







  if (!sheikh || !surah) return;







  // استخدم المسار الحالي إن وُجد (من المانيفست) وإلا استخدم المسار التقليدي



  const audioPath = currentSheikhAudioPath || (`اصوات قرءان/${sheikh.folder}/${String(currentSheikhSurahId).padStart(3, '0')}.mp3`);







  // محاولة التحميل



  const link = document.createElement('a');



  link.href = audioPath;



  link.download = `${String(currentSheikhSurahId).padStart(3, '0')} - ${surah.name} - ${sheikh.shortName}.mp3`;



  document.body.appendChild(link);







  try {



    link.click();



  } catch (e) {



    alert('قد تحتاج إلى تحميل الملف يدويًا من المجلد');



  } finally {



    document.body.removeChild(link);



  }



}







// مشاركة سورة الشيخ



function shareSheikhSurah() {



  if (!currentSheikhSurahId || !currentSheikhId) {



    alert('اختر سورة أولاً');



    return;



  }







  const sheikh = sheikhs.find(s => s.id === currentSheikhId);



  const surah = surahs.find(s => s.number === currentSheikhSurahId);







  if (!sheikh || !surah) return;







  const fileUrl = currentSheikhAudioPath || `اصوات قرءان/${sheikh.folder}/${String(currentSheikhSurahId).padStart(3, '0')}.mp3`;



  const text = `🌙 استمع إلى ${surah.name} بصوت الشيخ ${sheikh.name}\nالملف: ${fileUrl}\nمن موقع رمضان كريم 🎙️`;







  if (navigator.share) {



    navigator.share({



      title: 'القرآن الكريم',



      text: text,



      url: window.location.href



    }).catch(err => console.log('خطأ في المشاركة:', err));



  } else {



    navigator.clipboard.writeText(text).then(() => {



      alert('✅ تم نسخ النص إلى الحافظة');



    });



  }



}







// ===============================================



// دوال المصحف الكامل (completeMusha page)



// ===============================================







let currentCompleteMusha = 1;







// تحميل قائمة السور



function loadCompleteMusha() {



  const select = document.getElementById('mushafSurahSelect');



  if (!select) return;







  while (select.options.length > 1) {



    select.remove(1);



  }







  surahs.forEach(surah => {



    const option = document.createElement('option');



    option.value = surah.number;



    option.textContent = `${surah.number}. ${surah.name}`;



    select.appendChild(option);



  });



}







// عرض السورة



async function displayMushaContetnt() {



  const select = document.getElementById('mushafSurahSelect');



  if (!select || !select.value) return;







  currentCompleteMusha = parseInt(select.value);



  const surah = surahs.find(s => s.number === currentCompleteMusha);



  if (!surah) return;







  const container = document.getElementById('mushafContent');



  if (!container) return;







  container.innerHTML = '<p style="color: #d4af37; text-align: center;">جاري التحميل...</p>';







  try {



    const response = await fetch(`https://api.alquran.cloud/v1/surah/${currentCompleteMusha}/ar.asad`);



    const data = await response.json();







    if (!data.data || !data.data.ayahs) throw new Error('لا توجد بيانات');







    const ayahs = data.data.ayahs;







    let html = `



      <div style="text-align: center; margin-bottom: 1.5rem; border-bottom: 2px solid #d4af37; padding-bottom: 1rem;">



        <h3 style="color: #1a472a; font-size: 1.8rem; margin: 0;">



          سورة ${surah.name}



        </h3>



        <p style="color: #666; margin: 0.5rem 0 0 0;">



          ${surah.type === 'مكية' ? '✋ مكية' : '📖 مدنية'} • ${surah.verses} آية



        </p>



      </div>



    `;







    if (currentCompleteMusha !== 9) {



      html += `



        <div style="text-align: center; margin: 1.5rem 0; font-weight: bold; 



                    color: #d4af37; font-size: 1.3rem; border-top: 2px solid #ccc;



                    border-bottom: 2px solid #ccc; padding: 1rem 0;">



          ✦ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ✦



        </div>



      `;



    }







    html += `<div style="text-align: justify; line-height: 2.2; margin: 1rem 0; font-size: 1.4rem;">`;







    ayahs.forEach(ayah => {



      html += `



        <div style="margin-bottom: 1rem; padding: 0.5rem; border-radius: 4px; transition: background 0.3s;" 

             onmouseover="this.style.background='#f0f8f0'" 

             onmouseout="this.style.background='transparent'">

          <span style="color: #1a472a; font-weight: 600;">${ayah.text}</span>

          <span style="color: #d4af37; font-weight: bold; margin: 0 0.3rem; font-size: 1.1rem;">

            ﴿${ayah.numberInSurah}﴾

          </span>

        </div>



      `;



    });







    html += `</div>`;







    html += `



      <div style="text-align: center; margin-top: 2rem; padding-top: 1rem; 



                  border-top: 2px solid #d4af37; color: #d4af37; font-weight: bold; font-size: 1rem;">



        ✧ صَدَقَ اللَّهُ العَظِيمُ ✧



      </div>



    `;







    container.innerHTML = html;



    console.log(`✅ تم عرض سورة ${surah.name}`);







  } catch (error) {



    console.error('❌ خطأ:', error);



    container.innerHTML = `



      <p style="color: #ff6b6b; text-align: center;">❌ حدث خطأ في التحميل</p>



    `;



  }



}







// التنقل بين السور



function previousMushafSurah() {



  if (currentCompleteMusha > 1) {



    currentCompleteMusha--;



    const select = document.getElementById('mushafSurahSelect');



    if (select) {



      select.value = currentCompleteMusha;



      displayMushaContetnt();



    }



  }



}







function nextMushafSurah() {



  if (currentCompleteMusha < 114) {



    currentCompleteMusha++;



    const select = document.getElementById('mushafSurahSelect');



    if (select) {



      select.value = currentCompleteMusha;



      displayMushaContetnt();



    }



  }



}







// استدعاء التهيئة عند الحاجة



document.addEventListener('DOMContentLoaded', () => {



  setTimeout(loadCompleteMusha, 500);



});



/* --- New Social Platform Logic --- */







// Auth Variables



let currentAuthStep = 1;



let generatedOTP = '123456'; // Simulation



let isRegistered = localStorage.getItem('socialUser') ? true : false;



currentUser = JSON.parse(localStorage.getItem('socialUser')) || {



  name: 'ضيف',



  username: 'guest',



  avatar: 'https://ui-avatars.com/api/?name=Guest'



};







// Initial Setup



document.addEventListener('DOMContentLoaded', () => {



  // Update Daily Content immediately on page load

  checkAndUpdateDailyVerse();



  if (isRegistered) {



    updateUserInterface();



  }



  // Load initial posts



  renderPosts();



});







// Update UI based on auth state



function updateUserInterface() {



  const avatar = document.getElementById('socialUserAvatar');



  const name = document.getElementById('socialUserName');



  const handle = document.getElementById('socialUserHandle');



  const postAvatar = document.getElementById('postCreatorAvatar');



  const navAuthBtn = document.getElementById('authBtn');



  const navUserWelcome = document.getElementById('userWelcome');







  // Update Social Page Profile



  if (socialCurrentUser) {



    if (avatar) avatar.src = socialCurrentUser.avatar;



    if (name) name.textContent = socialCurrentUser.name;



    if (handle) handle.textContent = '@' + socialCurrentUser.username;



    if (postAvatar) postAvatar.src = socialCurrentUser.avatar;



  }







  // Update Navbar Button



  if (navAuthBtn && isRegistered) {



    // Hide Login Button



    navAuthBtn.style.display = 'none';







    // Show Welcome Section



    if (navUserWelcome) {



      navUserWelcome.style.display = 'flex';



      document.getElementById('userAvatar').src = socialCurrentUser.avatar;



      document.getElementById('userName').textContent = socialCurrentUser.name;



    }



  } else {



    // Show Login Button



    if (navAuthBtn) {



      navAuthBtn.style.display = 'flex';



      navAuthBtn.innerHTML = '🔐 دخول / تسجيل';



      navAuthBtn.onclick = openAuthModal;



    }



    if (navUserWelcome) navUserWelcome.style.display = 'none';



  }



}







function logout() {



  if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {



    localStorage.removeItem('socialUser');



    isRegistered = false;



    socialCurrentUser = null;



    location.reload();



  }



}







// Auth Modal Functions



function openAuthModal() {



  document.getElementById('authModal').classList.add('active');



  showAuthLogin(); // Default to login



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







function sendOTP() {



  const phone = document.getElementById('regPhone').value;



  const name = document.getElementById('regFirstName').value;







  if (!phone || !name) {



    alert('يرجى إكمال جميع البيانات');



    return;



  }







  // Simulate Sending



  alert(`تم إرسال رمز التحقق إلى ${phone}\nالرمز: 123456`);







  document.getElementById('otpPhoneDisplay').textContent = phone;



  document.querySelectorAll('.reg-step').forEach(el => el.classList.remove('active'));



  document.getElementById('authOTP').classList.add('active');







  // Auto focus first input



  setTimeout(() => document.querySelector('.otp-input').focus(), 100);



}







function focusNext(el, index) {



  if (el.value.length === 1) {



    const next = document.querySelector(`.otp-input:nth-child(${index + 1})`);



    if (next) next.focus();



  }



}







function verifyOTP() {



  const inputs = document.querySelectorAll('.otp-input');



  let enteredOTP = '';



  inputs.forEach(input => enteredOTP += input.value);







  if (enteredOTP === '123456') {



    // Success



    const firstName = document.getElementById('regFirstName').value;



    const lastName = document.getElementById('regLastName').value;



    const username = document.getElementById('regUsername').value;







    currentUser = {



      name: `${firstName} ${lastName}`,



      username: username,



      avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`



    };







    localStorage.setItem('socialUser', JSON.stringify(currentUser));



    isRegistered = true;







    alert('تم التسجيل بنجاح! أهلاً بك في مجتمع رمضان.');



    closeAuthModal();



    updateUserInterface();



    showPage('social'); // Go to social page



  } else {



    alert('الرمز غير صحيح، حاول مرة أخرى');



    inputs.forEach(i => i.value = '');



    inputs[0].focus();



  }



}







function performLogin() {



  // Simulated Login



  const user = document.getElementById('loginUser').value;



  if (user) {



    alert('تم تسجيل الدخول بنجاح');



    closeAuthModal();



    showPage('social');



  }



}







// Post Creation Logic



let currentMedia = null;



let currentMediaType = null;







function handleFileUpload(input, type) {



  const file = input.files[0];



  if (!file) return;







  const previewContainer = document.getElementById('uploadPreview');



  const imgPreview = document.getElementById('imagePreview');



  const vidPreview = document.getElementById('videoPreview');



  const scanProgress = document.getElementById('scanProgress');



  const scanBar = document.getElementById('scanBar');



  const scanStatus = document.getElementById('scanStatus');







  previewContainer.style.display = 'block';



  scanProgress.style.display = 'block';



  scanStatus.textContent = 'جاري المسح للتأكد من خلو المحتوى من المخالفات...';



  scanBar.style.width = '0%';







  // Simulate Scanning (Mocking Content Moderation)



  let progress = 0;



  const interval = setInterval(() => {



    progress += 10;



    scanBar.style.width = `${progress}%`;



    if (progress >= 100) {



      clearInterval(interval);



      scanStatus.textContent = '✅ المحتوى امن وسليم';



      scanStatus.style.color = 'green';



      setTimeout(() => {



        scanProgress.style.display = 'none';



      }, 1000);



    }



  }, 300);







  const reader = new FileReader();



  reader.onload = (e) => {



    currentMedia = e.target.result;



    currentMediaType = type;







    if (type === 'image') {



      imgPreview.src = currentMedia;



      imgPreview.style.display = 'block';



      vidPreview.style.display = 'none';



    } else {



      vidPreview.src = currentMedia;



      vidPreview.style.display = 'block';



      imgPreview.style.display = 'none';



    }



  };



  reader.readAsDataURL(file);



}







function clearUpload() {



  document.getElementById('uploadPreview').style.display = 'none';



  document.getElementById('postImage').value = '';



  document.getElementById('postVideo').value = '';



  currentMedia = null;



  currentMediaType = null;



}







function publishPost() {



  const text = document.getElementById('postText').value;







  if (!text && !currentMedia) {



    alert('اكتب شيئاً أو شارك صورة/فيديو');



    return;



  }







  // Content Filter (Simple)



  const forbidden = ['اغاني', 'موسيقى', 'رقص', 'songs', 'music'];



  if (forbidden.some(word => text.includes(word))) {



    alert('⚠️ عذراً، هذا المحتوى قد يخالف سياسة المنصة (لا للموسيقى والأغاني).');



    return;



  }







  const post = {



    id: Date.now(),



    author: currentUser,



    text: text,



    media: currentMedia,



    mediaType: currentMediaType,



    time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),



    likes: 0,



    comments: []



  };







  // Add to top of feed



  const feed = document.getElementById('socialFeed');



  const postElement = createPostElement(post);



  feed.insertBefore(postElement, feed.firstChild);







  // Reset



  document.getElementById('postText').value = '';



  clearUpload();



}







function createPostElement(post) {



  const div = document.createElement('div');



  div.className = 'post-card';







  let mediaHtml = '';



  if (post.media) {



    if (post.mediaType === 'image') {



      mediaHtml = `<img src="${post.media}" class="post-media">`;



    } else {



      mediaHtml = `<video src="${post.media}" class="post-media" controls></video>`;



    }



  }







  div.innerHTML = `



      <div class="post-header">



         <img src="${post.author.avatar}" class="post-avatar">



         <div class="post-meta">



           <h4>${post.author.name}</h4>



           <span class="post-time">${post.time}</span>



         </div>



      </div>



      <div class="post-content">${post.text.replace(/\n/g, '<br>')}</div>



      ${mediaHtml}



      <div class="post-footer">



         <button class="action-btn-post" onclick="toggleLike(this)"><i class="far fa-heart"></i> إعجاب</button>



         <button class="action-btn-post" onclick="toggleComments(this)"><i class="far fa-comment"></i> تعليق</button>



         <button class="action-btn-post"><i class="fas fa-share"></i> مشاركة</button>



      </div>



   `;



  return div;



}







function toggleLike(btn) {



  const icon = btn.querySelector('i');



  if (btn.classList.contains('active')) {



    btn.classList.remove('active');



    icon.className = 'far fa-heart';



    btn.innerHTML = '<i class="far fa-heart"></i> إعجاب';



  } else {



    btn.classList.add('active');



    icon.className = 'fas fa-heart';



    btn.innerHTML = '<i class="fas fa-heart"></i> أعجبني';



  }



}







// Daily Content Logic - Enhanced with more verses



const dailyVerses = [

  { text: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ", ref: "البقرة: 183" },

  { text: "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ", ref: "البقرة: 185" },

  { text: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", ref: "البقرة: 186" },

  { text: "وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ", ref: "آل عمران: 132" },

  { text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ", ref: "آل عمران: 8" },

  { text: "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ", ref: "آل عمران: 191" },

  { text: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ", ref: "غافر: 60" },

  { text: "يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ", ref: "يونس: 57" },

  { text: "وَمَا أَصَابَكُم مِّن مُّصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ وَيَعْفُو عَن كَثِيرٍ", ref: "الشورى: 30" },

  { text: "إِنَّمَا يَتَقَبَّلُ اللَّهُ مِنَ الْمُتَّقِينَ", ref: "المائدة: 27" },

  { text: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", ref: "الطلاق: 2-3" },

  { text: "وَمَنْ أَوْفَىٰ بِعَهْدِهِ مِنَ اللَّهِ", ref: "آل عمران: 40" },

  { text: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", ref: "البقرة: 153" },

  { text: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ", ref: "يوسف: 87" },

  { text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا", ref: "الشرح: 5-6" },

  { text: "وَقُل رَّبِّ زِدْنِي عِلْمًا", ref: "طه: 114" },

  { text: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ", ref: "القمر: 17" },

  { text: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", ref: "البخاري" },

  { text: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ", ref: "مسلم" },

  { text: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَىٰ", ref: "البخاري" },

  { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى", ref: "مسلم" },

  { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", ref: "البقرة: 201" },

  { text: "وَاعْبُدْ رَبَّكَ حَتَّىٰ يَأْتِيَكَ الْيَقِينُ", ref: "الحجر: 99" },

  { text: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ", ref: "الذاريات: 56" },

  { text: "وَلِكُلِّ أُمَّةٍ جَعَلْنَا مَنسَكًا لِّيَذْكُرُوا اسْمَ اللَّهِ عَلَىٰ مَا رَزَقَهُم مِّن بَهِيمَةِ الْأَنْعَامِ", ref: "الحج: 34" },

  { text: "يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", ref: "آل عمران: 200" },

  { text: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ", ref: "آل عمران: 133" },

  { text: "فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ سَيَذَّكَّرُ مَن يَخْشَىٰ", ref: "الأعلى: 9-10" },

  { text: "وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ أَعَدَّ اللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا", ref: "الأحزاب: 35" },

  { text: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا", ref: "الأحزاب: 56" },

  { text: "لَقَدْ مَنَّ اللَّهُ عَلَى الْمُؤْمِنِينَ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِّنْ أَنفُسِهِمْ", ref: "آل عمران: 164" }

];



// Enhanced daily content function with better date-based rotation

function updateDailyContent() {

  const today = new Date();

  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);

  const verseIndex = dayOfYear % dailyVerses.length;



  const verse = dailyVerses[verseIndex];

  const verseEl = document.getElementById('dailyVerseText');

  const refEl = document.getElementById('dailyVerseRef');



  if (verseEl) verseEl.textContent = `"${verse.text}"`;

  if (refEl) refEl.textContent = verse.ref;



  // Store today's verse in localStorage for persistence

  const todayString = today.toDateString();

  localStorage.setItem('todayVerse', JSON.stringify({

    date: todayString,

    text: verse.text,

    ref: verse.ref

  }));

}



// Function to check and update verse if it's a new day

function checkAndUpdateDailyVerse() {

  const today = new Date().toDateString();

  const storedVerse = JSON.parse(localStorage.getItem('todayVerse') || '{}');



  if (storedVerse.date !== today) {

    updateDailyContent();

  } else {

    // Use stored verse for today

    const verseEl = document.getElementById('dailyVerseText');

    const refEl = document.getElementById('dailyVerseRef');



    if (verseEl && storedVerse.text) verseEl.textContent = `"${storedVerse.text}"`;

    if (refEl && storedVerse.ref) refEl.textContent = storedVerse.ref;

  }

}







// Initial Mock Posts



function renderPosts() {



  // Ensure placeholder post is there or add default ones



}











function toggleComments(btn) {



  const card = btn.closest('.post-card');



  let commentsSection = card.querySelector('.comments-section');







  if (!commentsSection) {



    commentsSection = document.createElement('div');



    commentsSection.className = 'comments-section';



    commentsSection.innerHTML = `



           <div class="comment-item">



              <img src="https://ui-avatars.com/api/?name=Ali" class="comment-avatar">



              <div class="comment-bubble">



                 <div class="comment-name">علي حسن</div>



                 <div>ما شاء الله، بارك الله فيك.</div>



              </div>



           </div>



           <div class="comment-item" style="display:flex; gap:0.5rem; width:100%;">



               <img src="https://ui-avatars.com/api/?name=User" class="comment-avatar">



               <input type="text" placeholder="اكتب تعليقاً..." style="flex:1; padding:0.8rem; border:1px solid #ddd; border-radius:20px;" 



                 onkeydown="if(event.key === 'Enter') { 



                    const p = document.createElement('div');



                    p.className='comment-item';



                    p.innerHTML='<img src=\'https://ui-avatars.com/api/?name=User\' class=\'comment-avatar\'><div class=\'comment-bubble\'><div class=\'comment-name\'>أنا</div><div>'+this.value+'</div></div>';



                    this.closest('.comments-section').insertBefore(p, this.parentNode);



                    this.value='';



                 }">



           </div>



        `;



    // Insert after post-content or post-media



    // Actually post-footer is last.



    card.appendChild(commentsSection);



  }







  if (commentsSection.classList.contains('show')) {



    commentsSection.classList.remove('show');



  } else {



    commentsSection.classList.add('show');



  }



}







/* --- Community Platform Logic (New) --- */







let cp_posts = JSON.parse(localStorage.getItem('cp_posts')) || [];



let cp_visits = parseInt(localStorage.getItem('cp_visits')) || 0;







function cp_init() {



  console.log('?? Loading Community Platform...');



  cp_updateProfile();



  cp_renderPosts();



  cp_fetchVerse();



  cp_checkVisit();



}







function cp_updateProfile() {



  const user = typeof currentUser !== 'undefined' && currentUser ? currentUser : '���';



  const avatar = typeof userAvatar !== 'undefined' && userAvatar ? userAvatar :



    'https://ui-avatars.com/api/?name=' + user + '&background=random';







  const nameEl = document.getElementById('cp-user-name');



  const avEl = document.getElementById('cp-user-avatar');



  if (nameEl) nameEl.textContent = user;



  if (avEl) avEl.src = avatar;







  // Count user posts



  const postsCount = cp_posts.filter(p => p.author === user).length;



  // Count user likes received



  const likesCount = cp_posts.reduce((acc, p) => p.author === user ? acc + (p.likes || 0) : acc, 0);







  const countEl = document.getElementById('cp-posts-count');



  const likesEl = document.getElementById('cp-likes-count');



  if (countEl) countEl.textContent = postsCount;



  if (likesEl) likesEl.textContent = likesCount;



}







function cp_checkVisit() {



  const ua = navigator.userAgent;



  // Simple check for PC



  if (!localStorage.getItem('cp_visit_counted') && !/Mobile|Android|iPhone/i.test(ua)) {



    cp_visits++;



    localStorage.setItem('cp_visits', cp_visits);



    localStorage.setItem('cp_visit_counted', 'true');



  }



  const visitEl = document.getElementById('pc-visits-count');



  if (visitEl) visitEl.textContent = cp_visits;



}







async function cp_fetchVerse() {



  try {



    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);



    const verseIndex = (dayOfYear % 6236) + 1;



    const res = await fetch('https://api.alquran.cloud/v1/ayah/' + verseIndex + '/editions/quran-uthmani');



    const data = await res.json();







    if (data.data && data.data[0]) {



      const verse = data.data[0];



      const textEl = document.getElementById('dailyVerseText');



      const refEl = document.getElementById('dailyVerseRef');



      if (textEl) textEl.textContent = verse.text;



      if (refEl) refEl.textContent = '[' + verse.surah.name + ': ' + verse.numberInSurah + ']';



    }



  } catch (e) {



    console.error('Verse fetch error', e);



    const textEl = document.getElementById('dailyVerseText');



    if (textEl) textEl.textContent = '�� ���� �� ����� ����� ������ �� ������';



  }



}







function previewMedia() {



  const input = document.getElementById('postMedia');



  const display = document.getElementById('fileNameDisplay');



  if (input && input.files && input.files[0]) {



    if (display) display.textContent = input.files[0].name;



  }



}







function publishPost() {



  const contentEl = document.getElementById('postContent');



  const mediaInput = document.getElementById('postMedia');



  if (!contentEl) return;







  const content = contentEl.value;







  if (!content && (!mediaInput || !mediaInput.files || !mediaInput.files[0])) {



    alert('���� ���� �� ���� ����');



    return;



  }







  const user = typeof currentUser !== 'undefined' && currentUser ? currentUser : '���';



  const avatar = typeof userAvatar !== 'undefined' && userAvatar ? userAvatar :



    'https://ui-avatars.com/api/?name=' + user + '&background=random';







  if (mediaInput && mediaInput.files && mediaInput.files[0]) {



    const file = mediaInput.files[0];



    // Mock Moderation Logic: If file name has 'bad', replace with video



    const isBad = file.name.toLowerCase().includes('bad') || Math.random() < 0.1;







    if (isBad && file.type.startsWith('image/')) {



      cp_savePost(user, avatar, content + '\n\n[�� ������� ������ ������ ��� �������]', 'video', 'video/videoplayback (2).mp4');



    } else {



      const reader = new FileReader();



      reader.onload = function (e) {



        const type = file.type.startsWith('video/') ? 'video' : 'image';



        cp_savePost(user, avatar, content, type, e.target.result);



      };



      reader.readAsDataURL(file);



    }



  } else {



    cp_savePost(user, avatar, content, null, null);



  }



}







function cp_savePost(user, avatar, content, mediaType, mediaUrl) {



  const newPost = {



    id: Date.now(),



    author: user,



    authorAvatar: avatar,



    content: content,



    mediaType: mediaType,



    mediaUrl: mediaUrl,



    timestamp: new Date().toISOString(),



    likes: 0,



    comments: []



  };







  try {



    cp_posts.unshift(newPost); // Add to top



    localStorage.setItem('cp_posts', JSON.stringify(cp_posts));







    const contentEl = document.getElementById('postContent');



    const mediaInput = document.getElementById('postMedia');



    const display = document.getElementById('fileNameDisplay');







    if (contentEl) contentEl.value = '';



    if (mediaInput) mediaInput.value = '';



    if (display) display.textContent = '';







    cp_renderPosts();



    cp_updateProfile();



  } catch (e) {



    alert('��� ��� ����� ����� (�� ���� ������� ������): ' + e.message);



    cp_posts.shift(); // Remove failed post



  }



}







function cp_renderPosts() {



  const feed = document.getElementById('postsFeed');



  if (!feed) return;



  feed.innerHTML = '';







  cp_posts.forEach(post => {



    const date = new Date(post.timestamp).toLocaleDateString('ar-EG');



    let mediaHtml = '';



    if (post.mediaUrl) {



      if (post.mediaType === 'video') {



        mediaHtml = '<video controls class="post-media" src="' + post.mediaUrl + '"></video>';



      } else {



        mediaHtml = '<img class="post-media" src="' + post.mediaUrl + '" loading="lazy">';



      }



    }







    let commentsHtml = '';



    if (post.comments) {



      commentsHtml = post.comments.map(c =>



        '<div class="comment-item">' +



        '<img src="' + c.avatar + '" class="comment-avatar">' +



        '<div class="comment-box">' +



        '<div class="comment-author">' + c.author + '</div>' +



        '<div class="comment-text">' + c.text + '</div>' +



        '</div>' +



        '</div>'



      ).join('');



    }







    const el = document.createElement('div');



    el.className = 'post-card';



    el.innerHTML =



      '<div class="post-header">' +



      '<img src="' + post.authorAvatar + '" class="post-avatar">' +



      '<div class="post-meta">' +



      '<span class="post-author">' + post.author + '</span>' +



      '<span class="post-time">' + date + '</span>' +



      '</div>' +



      '</div>' +



      '<div class="post-content">' + post.content + '</div>' +



      mediaHtml +



      '<div class="interaction-bar">' +



      '<button class="action-btn" onclick="cp_toggleLike(' + post.id + ')">?? ' + (post.likes || 0) + ' �����</button>' +



      '<button class="action-btn" onclick="cp_toggleComments(' + post.id + ')">?? ' + (post.comments ? post.comments.length : 0) + ' �����</button>' +



      '<button class="action-btn" onclick="cp_sharePost()">?? ������</button>' +



      '</div>' +



      '<div class="comments-section" id="comments-' + post.id + '">' +



      commentsHtml +



      '<div class="comment-item">' +



      '<input type="text" class="post-input-area" id="input-' + post.id + '" placeholder="���� ������..." style="height:40px; margin-bottom:0;">' +



      '<button class="publish-btn" style="padding:0.5rem 1rem; margin-right:0.5rem;" onclick="cp_addComment(' + post.id + ')">�����</button>' +



      '</div>' +



      '</div>';



    feed.appendChild(el);



  });



}







function cp_toggleLike(id) {



  const post = cp_posts.find(p => p.id === id);



  if (post) {



    post.likes = (post.likes || 0) + 1;



    localStorage.setItem('cp_posts', JSON.stringify(cp_posts));



    cp_renderPosts();



    cp_updateProfile();



  }



}







function cp_toggleComments(id) {



  const el = document.getElementById('comments-' + id);



  if (el) el.classList.toggle('show');



}







function cp_addComment(id) {



  const input = document.getElementById('input-' + id);



  if (!input) return;



  const text = input.value;



  if (!text) return;







  const post = cp_posts.find(p => p.id === id);



  if (post) {



    const user = typeof currentUser !== 'undefined' && currentUser ? currentUser : '���';



    const avatar = typeof userAvatar !== 'undefined' && userAvatar ? userAvatar :



      'https://ui-avatars.com/api/?name=' + user + '&background=random';







    if (!post.comments) post.comments = [];



    post.comments.push({



      author: user,



      avatar: avatar,



      text: text,



      timestamp: new Date().toISOString()



    });







    localStorage.setItem('cp_posts', JSON.stringify(cp_posts));



    cp_renderPosts();



  }



}







function cp_sharePost() {



  alert('�� ��� ���� �������!');



}







function createNewGroup() {



  const name = prompt('��� �������� ������:');



  if (name) {



    const list = document.getElementById('groupsList');



    if (list) {



      const d = document.createElement('div');



      d.className = 'group-item';



      d.innerHTML =



        '<div class="group-icon">??</div>' +



        '<div>' +



        '<div style="font-weight:bold;">' + name + '</div>' +



        '<div style="font-size:0.8rem; color:#666;">1 ���</div>' +



        '</div>';



      list.appendChild(d);



      alert('�� ����� ��������: ' + name);



    }



  }



}



