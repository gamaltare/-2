// ===============================================
// دوال المصحف الكامل (index(1).html)
// ===============================================

let currentMushafSurah = 1;

// تحميل قائمة السور في dropdown
function loadSurahsInMushaf() {
  const select = document.getElementById('surahSelect');
  if (!select) {
    console.warn('⚠️ عنصر surahSelect غير موجود');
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
    option.textContent = `${surah.number}. ${surah.name}`;
    select.appendChild(option);
  });

  // إضافة event listener
  select.addEventListener('change', () => {
    if (select.value) {
      displaySurahInMushaf(parseInt(select.value));
    }
  });

  console.log('✅ تم تحميل قائمة السور في المصحف');
}

// عرض السورة بشكل مصحفي
async function displaySurahInMushaf(surahNumber) {
  currentMushafSurah = surahNumber;
  const container = document.getElementById('quranContainer');
  if (!container) return;

  const surah = surahs.find(s => s.number === surahNumber);
  if (!surah) return;

  container.innerHTML = '<p style="color: #d4af37; font-size: 1.2rem;">جاري التحميل...</p>';

  try {
    // جلب نص السورة من API
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/ar.asad`);
    const data = await response.json();

    if (!data.data || !data.data.ayahs) {
      throw new Error('لا توجد بيانات للسورة');
    }

    const ayahs = data.data.ayahs;

    // بناء النص المصحفي
    let html = `
      <div style="max-width: 950px; margin: 0 auto;">
        <!-- معلومات السورة -->
        <div style="text-align: center; margin-bottom: 2.5rem; border-bottom: 4px solid #d4af37; padding-bottom: 2rem;">
          <h2 style="color: #1a472a; font-size: 2.5rem; margin: 0; font-weight: 900; 
                font-family: 'Amiri', serif; letter-spacing: 2px;">
            ﴿ سورة ${surah.name} ﴾
          </h2>
          <div style="color: #d4af37; margin: 1rem 0 0 0; font-size: 1.2rem; font-weight: 700;">
            ${surah.type === 'مكية' ? '✋ مكية' : '📖 مدنية'} &bull; <span style="color: #1a472a;">${surah.verses} آية</span>
          </div>
        </div>

        <!-- محتوى السورة -->
        <div style="font-size: 1.6rem; color: #1a1a1a; word-spacing: 0.4rem; letter-spacing: 0.5px; 
                    font-family: 'Amiri', 'Arial', serif; line-height: 2.6;">
    `;

    // إضافة "بسم الله الرحمن الرحيم" إذا لم تكن التوبة
    if (surahNumber !== 9) {
      html += `
        <div style="text-align: center; margin: 2.5rem 0 2.5rem 0; font-weight: bold; 
                    color: #d4af37; font-size: 1.7rem; font-family: 'Amiri', serif;
                    border-top: 3px solid #d4af37;
                    border-bottom: 3px solid #d4af37; 
                    padding: 2rem 0; letter-spacing: 1px;">
          ✦ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ✦
        </div>
      `;
    }

    // إضافة الآيات بتنسيق أفضل
    ayahs.forEach((ayah, index) => {
      html += `
        <div style="margin: 2rem 0; text-align: justify; padding: 0 1rem;">
          <span style="color: #333; line-height: 2.6;">
            ${ayah.text}
          </span>
          <span style="color: #d4af37; font-weight: 900; margin-right: 1rem; font-size: 1.4rem;">
            ﴿${ayah.numberInSurah}﴾
          </span>
        </div>
      `;
    });

    html += `
        </div>

        <!-- نهاية السورة -->
        <div style="text-align: center; margin-top: 3rem; padding-top: 2rem; 
                    border-top: 4px solid #d4af37; 
                    color: #d4af37; font-weight: 900; font-size: 1.3rem; 
                    font-family: 'Amiri', serif; letter-spacing: 1px;">
          ✧ صَدَقَ اللَّهُ العَظِيمُ ✧
        </div>
      </div>
    `;

    container.innerHTML = html;
    console.log(`✅ تم عرض سورة ${surah.name}`);

  } catch (error) {
    console.error('❌ خطأ في تحميل السورة:', error);
    container.innerHTML = `
      <div style="padding: 2rem; text-align: center; color: #ff6b6b;">
        <p style="font-size: 1.1rem;">❌ حدث خطأ في تحميل السورة</p>
        <p style="color: #666;">الرجاء التأكد من الاتصال بالإنترنت وحاول مرة أخرى</p>
      </div>
    `;
  }
}

// الذهاب للسورة السابقة
function previousSurah() {
  if (currentMushafSurah > 1) {
    currentMushafSurah--;
    const select = document.getElementById('surahSelect');
    if (select) {
      select.value = currentMushafSurah;
      displaySurahInMushaf(currentMushafSurah);
    }
  }
}

// الذهاب للسورة التالية
function nextSurah() {
  if (currentMushafSurah < 114) {
    currentMushafSurah++;
    const select = document.getElementById('surahSelect');
    if (select) {
      select.value = currentMushafSurah;
      displaySurahInMushaf(currentMushafSurah);
    }
  }
}

// استدعاء التهيئة عند تحميل الصفحة
// جاهز للعمل في index(1).html
