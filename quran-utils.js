// متغيرات لتتبع المصحف الكامل
let currentFullQuranSurah = 1;

// تحميل قائمة السور في الـ dropdown
function loadFullQuranSurahs() {
  const select = document.getElementById('fullquranSurahSelect');
  if (!select) {
    console.warn('⚠️ عنصر fullquranSurahSelect غير موجود');
    return;
  }

  // مسح الخيارات السابقة
  while (select.options.length > 1) {
    select.remove(1);
  }

  // إضافة السور
  surahs.forEach(surah => {
    const option = document.createElement('option');
    option.value = surah.number;
    option.textContent = `${surah.number}. ${surah.name} (${surah.verses} آية)`;
    select.appendChild(option);
  });

  console.log('✅ تم تحميل قائمة السور');
}

// تحميل السورة الكاملة
async function loadFullSurah() {
  const select = document.getElementById('fullquranSurahSelect');
  if (!select || !select.value) {
    return;
  }

  currentFullQuranSurah = parseInt(select.value);
  const surah = surahs.find(s => s.number === currentFullQuranSurah);

  if (!surah) return;

  const contentDiv = document.getElementById('fullquranContent');
  if (!contentDiv) return;

  contentDiv.innerHTML = '<p style="color: #d4af37;">جاري التحميل...</p>';

  try {
    // جلب نص السورة من API
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${currentFullQuranSurah}/ar.asad`);
    const data = await response.json();

    if (!data.data || !data.data.ayahs) {
      throw new Error('لا توجد بيانات للسورة');
    }

    const ayahs = data.data.ayahs;

    // بناء النص المصحفي
    let html = `
      <div style="background: linear-gradient(135deg, #0f1a0f 0%, #1a2a1a 100%); 
                  padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(212, 175, 55, 0.2);">
        
        <!-- رقم السورة واسمها -->
        <div style="margin-bottom: 1.5rem; border-bottom: 2px solid #d4af37; padding-bottom: 1rem;">
          <h1 style="color: #d4af37; font-size: 2rem; margin: 0; font-weight: 900;">سورة ${surah.name}</h1>
          <p style="color: #a89860; margin: 0.5rem 0 0 0; font-size: 1rem;">
            ${surah.type === 'مكية' ? '✋ مكية' : '📖 مدنية'} • ${surah.verses} آية
          </p>
        </div>

        <!-- الآيات -->
        <div style="line-height: 2.2; font-size: 1.3rem; color: #e0e0e0; word-spacing: 0.3rem;">
    `;

    // إضافة "بسم الله الرحمن الرحيم" إذا لم تكن التوبة
    if (currentFullQuranSurah !== 9) {
      html += `
        <p style="text-align: center; color: #d4af37; font-weight: bold; 
                  margin: 2rem 0; font-size: 1.2rem; border-top: 1px solid #d4af37; 
                  border-bottom: 1px solid #d4af37; padding: 1rem 0;">
          بسم الله الرحمن الرحيم
        </p>
      `;
    }

    // إضافة الآيات
    ayahs.forEach((ayah, index) => {
      html += `
        <p style="margin: 1rem 0; padding-right: 2rem;">
          <span style="color: #d4af37; font-weight: bold; margin-left: 0.5rem;">﴿${ayah.numberInSurah}﴾</span>
          ${ayah.text}
        </p>
      `;
    });

    html += `
        </div>

        <!-- معلومات إضافية -->
        <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid #666; 
                    text-align: center; color: #a89860; font-size: 0.95rem;">
          <p>آخر السورة</p>
        </div>
      </div>
    `;

    contentDiv.innerHTML = html;
    console.log(`✅ تم تحميل سورة ${surah.name}`);

  } catch (error) {
    console.error('❌ خطأ في تحميل السورة:', error);
    contentDiv.innerHTML = `
      <div style="padding: 2rem; background: #2d0a0a; border-radius: 8px; color: #ff6b6b;">
        <p>❌ حدث خطأ في تحميل السورة</p>
        <p style="font-size: 0.9rem; color: #a89860;">الرجاء التأكد من الاتصال بالإنترنت وحاول مرة أخرى</p>
      </div>
    `;
  }
}

// الذهاب للسورة السابقة
function previousSurah() {
  if (currentFullQuranSurah > 1) {
    currentFullQuranSurah--;
    const select = document.getElementById('fullquranSurahSelect');
    if (select) {
      select.value = currentFullQuranSurah;
      loadFullSurah();
    }
  }
}

// الذهاب للسورة التالية
function nextSurah() {
  if (currentFullQuranSurah < 114) {
    currentFullQuranSurah++;
    const select = document.getElementById('fullquranSurahSelect');
    if (select) {
      select.value = currentFullQuranSurah;
      loadFullSurah();
    }
  }
}

// تهيئة قسم المصحف عند الحاجة
function initFullQuran() {
  loadFullQuranSurahs();
  console.log('✅ تم تهيئة قسم المصحف الكامل');
}
