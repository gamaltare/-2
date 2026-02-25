

/* --- Community & Stories Logic --- */



// State Management

let communityPosts = JSON.parse(localStorage.getItem('community_posts')) || [];

let communityStories = JSON.parse(localStorage.getItem('community_stories')) || [];

let pcVisits = parseInt(localStorage.getItem('pc_visits')) || 0;



// Initialize when DOM is ready

document.addEventListener('DOMContentLoaded', () => {

  initCommunity();



  // Hook into global navigation if needed

  const originalShowPage = window.showPage;

  window.showPage = function (pageName) {

    if (originalShowPage) originalShowPage(pageName);

    if (pageName === 'community') {

      initCommunity();

    }

  };

});



function initCommunity() {

  console.log('🚀 Loading Community Features...');

  updateUserProfile();

  cleanupStories(); // Remove expired stories

  renderStories();

  renderPosts();

  fetchDailyVerse();

  trackPCVisit();

}



// --- User Profile Management ---

function getCurrentUser() {

  const user = localStorage.getItem('ramadanUser');

  let avatar = localStorage.getItem('ramadanUserAvatar');



  // Validate avatar URL

  if (avatar && avatar.startsWith('data:image/')) {

    // Use fallback for invalid data URLs

    avatar = `https://ui-avatars.com/api/?name=${user || 'Guest'}&background=random`;

  } else if (!avatar || !(avatar.startsWith('http') || avatar.startsWith('//'))) {

    avatar = `https://ui-avatars.com/api/?name=${user || 'Guest'}&background=random`;

  }



  return {

    name: user || 'ضيف',

    avatar: avatar

  };

}



function updateUserProfile() {

  const user = getCurrentUser();



  // Sidebar elements

  const nameEl = document.getElementById('cp-user-name');

  const avEl = document.getElementById('cp-user-avatar');



  if (nameEl) nameEl.textContent = user.name;

  if (avEl) {

    // Validate avatar URL to prevent ERR_INVALID_URL

    const validAvatar = user.avatar &&

      user.avatar.trim() &&

      user.avatar !== 'undefined' &&

      user.avatar !== 'null' &&

      user.avatar.startsWith('data:') ?

      user.avatar :

      'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.name || 'User') + '&background=random';

    avEl.src = validAvatar;

  }



  // Stats

  const myPosts = communityPosts.filter(p => p.author === user.name).length;

  const myLikes = communityPosts.reduce((acc, p) => p.author === user.name ? acc + (p.likes || 0) : acc, 0);



  const countEl = document.getElementById('cp-posts-count');

  const likesEl = document.getElementById('cp-likes-count');



  if (countEl) countEl.textContent = myPosts;

  if (likesEl) likesEl.textContent = myLikes;

}



// --- Analytics ---

function trackPCVisit() {

  const ua = navigator.userAgent;

  const isMobile = /Mobile|Android|iPhone/i.test(ua);



  if (!isMobile && !sessionStorage.getItem('visited_community')) {

    pcVisits++;

    localStorage.setItem('pc_visits', pcVisits);

    sessionStorage.setItem('visited_community', 'true');

  }



  const visitEl = document.getElementById('pc-visits-count');

  if (visitEl) visitEl.textContent = pcVisits;

}



// --- Stories Feature (24 Hours) ---

function cleanupStories() {

  const now = Date.now();

  const oneDay = 24 * 60 * 60 * 1000;



  const validStories = communityStories.filter(story => {

    return (now - story.timestamp) < oneDay;

  });



  if (validStories.length !== communityStories.length) {

    communityStories = validStories;

    saveStories();

  }

}



function addStory() {

  // Check if user is logged in first

  const user = getCurrentUser();

  if (user.name === 'ضيف') {

    alert('يرجى تسجيل الدخول لإضافة قصة');

    return;

  }



  // Trigger file input or show modal logic here

  // For simplicity, we'll prompt for content or use a hidden file input

  const input = document.createElement('input');

  input.type = 'file';

  input.accept = 'image/*,video/*';

  input.onchange = function (e) {

    const file = e.target.files[0];

    if (!file) return;



    const reader = new FileReader();

    reader.onload = function (event) {

      const newStory = {

        id: Date.now(),

        author: user.name,

        avatar: user.avatar,

        mediaUrl: event.target.result,

        mediaType: file.type.startsWith('video/') ? 'video' : 'image',

        timestamp: Date.now()

      };



      communityStories.unshift(newStory);

      saveStories();

      renderStories();

    };

    reader.readAsDataURL(file);

  };

  input.click();

}



function saveStories() {

  localStorage.setItem('community_stories', JSON.stringify(communityStories));

}



function renderStories() {

  const container = document.getElementById('storiesContainer');

  if (!container) return;



  container.innerHTML = '';



  // Add Story Button

  const addBtn = document.createElement('div');

  addBtn.className = 'story-item add-story';

  addBtn.onclick = addStory;

  addBtn.innerHTML = `

        <div class="story-circle-add">+</div>

        <span class="story-name">قصتي</span>

    `;

  container.appendChild(addBtn);



  // Render Stories

  communityStories.forEach(story => {

    const el = document.createElement('div');

    el.className = 'story-item';

    el.onclick = () => viewStory(story.id);



    // Use media as thumbnail? Or user avatar with ring?

    // Let's use user avatar with a "ring" to indicate active story

    el.innerHTML = `

            <div class="story-circle">

                <img src="${story.avatar}" alt="${story.author}">

            </div>

            <span class="story-name">${story.author}</span>

        `;

    container.appendChild(el);

  });

}



function viewStory(id) {

  const story = communityStories.find(s => s.id === id);

  if (!story) return;



  // Create/Show Modal for Story

  const modal = document.createElement('div');

  modal.className = 'story-viewer-modal';

  modal.innerHTML = `

        <span class="close-story" onclick="this.parentElement.remove()">×</span>

        <div class="story-content">

            <div class="story-header">

                <img src="${story.avatar}" class="story-avatar-small">

                <span>${story.author}</span>

                <span style="font-size:0.8rem; opacity:0.7">${new Date(story.timestamp).toLocaleTimeString()}</span>

            </div>

            ${story.mediaType === 'video'

      ? `<video src="${story.mediaUrl}" controls autoplay class="story-media-full"></video>`

      : `<img src="${story.mediaUrl}" class="story-media-full">`

    }

        </div>

    `;

  document.body.appendChild(modal);



  // Remove automatically after video ends or 5 seconds for image?

  // For now, let user close it.

}



// --- Posts Logic ---

function previewMedia() {

  const input = document.getElementById('postMedia');

  const display = document.getElementById('fileNameDisplay');

  if (input && input.files && input.files[0]) {

    if (display) display.textContent = 'تم اختيار: ' + input.files[0].name;

  }

}



// Storage management function

function saveCommunityPosts() {

  try {

    const storageSize = JSON.stringify(communityPosts).length;

    const maxSize = 5 * 1024 * 1024; // 5MB limit



    if (storageSize > maxSize) {

      communityPosts = communityPosts.slice(0, 50); // Keep only 50 most recent posts

      console.log('Storage quota exceeded, removed old posts');

    }



    localStorage.setItem('community_posts', JSON.stringify(communityPosts));

  } catch (error) {

    if (error.name === 'QuotaExceededError') {

      console.error('Storage quota exceeded, clearing old posts');

      communityPosts = communityPosts.slice(0, 20);

      localStorage.setItem('community_posts', JSON.stringify(communityPosts));

    } else {

      console.error('Error saving posts:', error);

    }

  }

}



function publishPost() {

  const contentEl = document.getElementById('postContent');

  const mediaInput = document.getElementById('postMedia');

  if (!contentEl) return;



  const content = contentEl.value;

  const user = getCurrentUser();



  if (user.name === 'ضيف') {

    alert('يرجى تسجيل الدخول أولاً للمشاركة');

    return;

  }



  if (!content && (!mediaInput || !mediaInput.files || !mediaInput.files[0])) {

    alert('اكتب شيئاً أو اختر ملفاً');

    return;

  }



  if (mediaInput && mediaInput.files && mediaInput.files[0]) {

    const file = mediaInput.files[0];

    const reader = new FileReader();

    reader.onload = function (e) {

      const type = file.type.startsWith('video/') ? 'video' : 'image';

      savePost(user, content, type, e.target.result);

    };

    reader.readAsDataURL(file);

  } else {

    savePost(user, content, null, null);

  }

}



function savePost(user, content, mediaType, mediaUrl) {

  const newPost = {

    id: Date.now(),

    author: user.name,

    authorAvatar: user.avatar,

    content: content,

    mediaType: mediaType,

    mediaUrl: mediaUrl,

    timestamp: new Date().toISOString(),

    likes: 0,

    likedBy: [], // Track who liked to prevent double likes

    comments: []

  };



  communityPosts.unshift(newPost);

  saveCommunityPosts();



  // Clear inputs

  document.getElementById('postContent').value = '';

  const mediaInput = document.getElementById('postMedia');

  if (mediaInput) mediaInput.value = '';

  document.getElementById('fileNameDisplay').textContent = '';



  renderPosts();

  updateUserProfile();

}



function deletePost(id) {

  if (confirm('هل أنت متأكد من حذف هذا المنشور؟')) {

    communityPosts = communityPosts.filter(p => p.id !== id);

    saveCommunityPosts();

    renderPosts();

    updateUserProfile();

  }

}



function renderPosts() {

  const feed = document.getElementById('postsFeed');

  if (!feed) return;

  feed.innerHTML = '';



  const currentUser = getCurrentUser();



  communityPosts.forEach(post => {

    const date = new Date(post.timestamp).toLocaleDateString('ar-EG', {

      weekday: 'long', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'

    });



    let mediaHtml = '';

    if (post.mediaUrl) {

      if (post.mediaType === 'video') {

        mediaHtml = `<div class="media-container"><video controls class="post-media" src="${post.mediaUrl}"></video></div>`;

      } else {

        mediaHtml = `<div class="media-container"><img class="post-media" src="${post.mediaUrl}" loading="lazy"></div>`;

      }

    }



    // Delete button for owner

    const deleteBtn = (post.author === currentUser.name)

      ? `<button class="delete-btn" onclick="deletePost(${post.id})" title="حذف المنشور">🗑️</button>`

      : '';



    let commentsHtml = '';

    if (post.comments) {

      commentsHtml = post.comments.map(c => `

               <div class="comment-item">

                 <img src="${c.avatar}" class="comment-avatar">

                 <div class="comment-box">

                   <div class="comment-header">

                       <span class="comment-author">${c.author}</span>

                       <span class="comment-date">${new Date(c.timestamp).toLocaleTimeString('ar-EG')}</span>

                   </div>

                   <div class="comment-text">${c.text}</div>

                 </div>

               </div>

            `).join('');

    }



    const el = document.createElement('div');

    el.className = 'post-card';

    el.innerHTML = `

          <div class="post-header">

            <img src="${post.authorAvatar}" class="post-avatar">

            <div class="post-meta">

              <span class="post-author">${post.author}</span>

              <span class="post-time">${date}</span>

            </div>

            ${deleteBtn}

          </div>

          <div class="post-content">${post.content}</div>

          ${mediaHtml}

          <div class="post-footer-actions">

             <button class="action-btn" onclick="toggleLike(${post.id})">

                ❤️ <span>${post.likes || 0}</span> إعجاب

             </button>

             <button class="action-btn" onclick="toggleComments(${post.id})">

                💬 <span>${post.comments ? post.comments.length : 0}</span> تعليق

             </button>

             <button class="action-btn" onclick="sharePost(${post.id})">

                📤 مشاركة

             </button>

          </div>

          <div class="comments-section" id="comments-${post.id}">

             <div class="comments-list">${commentsHtml}</div>

             <div class="comment-input-area">

               <img src="${currentUser.avatar}" class="comment-avatar-small">

               <input type="text" class="comment-input" id="input-${post.id}" placeholder="اكتب تعليقاً..." 

                      onkeypress="if(event.key === 'Enter') addComment(${post.id})">

               <button class="send-comment-btn" onclick="addComment(${post.id})">➤</button>

             </div>

          </div>

        `;

    feed.appendChild(el);

  });

}



function toggleLike(id) {

  const post = communityPosts.find(p => p.id === id);

  if (post) {

    post.likes = (post.likes || 0) + 1;

    saveCommunityPosts();

    renderPosts();

    updateUserProfile(); // Update stats

  }

}



function toggleComments(id) {

  const el = document.getElementById('comments-' + id);

  if (el) el.classList.toggle('show');

}



function addComment(id) {

  const input = document.getElementById('input-' + id);

  if (!input) return;

  const text = input.value;

  if (!text) return;



  const post = communityPosts.find(p => p.id === id);

  if (post) {

    const user = getCurrentUser();

    if (user.name === 'ضيف') {

      alert('سجل الدخول للتعليق');

      return;

    }



    if (!post.comments) post.comments = [];

    post.comments.push({

      author: user.name,

      avatar: user.avatar,

      text: text,

      timestamp: new Date().toISOString()

    });



    saveCommunityPosts();

    renderPosts();

    // Keep comments open

    setTimeout(() => {

      const el = document.getElementById('comments-' + id);

      if (el) el.classList.add('show');

    }, 50);

  }

}



function sharePost(id) {

  const post = communityPosts.find(p => p.id === id);

  if (!post) return;



  const textToShare = `${post.author} نشر على مجتمع الخير:\n${post.content}\n\nزورونا في رمضان كريم!`;



  if (navigator.share) {

    navigator.share({

      title: 'منشور من مجتمع الخير',

      text: textToShare,

      url: window.location.href

    }).catch(err => console.log('Share failed', err));

  } else {

    // Fallback

    navigator.clipboard.writeText(textToShare).then(() => {

      alert('تم نسخ نص المنشور! يمكنك لصقه في أي مكان.');

    });

  }

}



// --- Daily Verse ---

async function fetchDailyVerse() {

  try {

    const textEl = document.getElementById('dailyVerseText');

    const refEl = document.getElementById('dailyVerseRef');



    if (!textEl) return;



    // Check if we already have today's verse cached

    const today = new Date().toDateString();

    const cached = JSON.parse(localStorage.getItem('daily_verse_cache'));



    if (cached && cached.date === today) {

      textEl.textContent = cached.text;

      if (refEl) refEl.textContent = cached.ref;

      return;

    }



    // Fetch new

    const randomAyah = Math.floor(Math.random() * 6236) + 1;

    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${randomAyah}/editions/quran-uthmani`);

    const data = await res.json();



    if (data.code === 200 && data.data[0]) {

      const verse = data.data[0];

      const text = verse.text;

      const ref = `[${verse.surah.name}: ${verse.numberInSurah}]`;



      textEl.textContent = text;

      if (refEl) refEl.textContent = ref;



      localStorage.setItem('daily_verse_cache', JSON.stringify({

        date: today,

        text: text,

        ref: ref

      }));

    }

  } catch (e) {

    console.error('Verse Error', e);

    const textEl = document.getElementById('dailyVerseText');

    if (textEl) textEl.textContent = 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا';

  }

}



function createNewGroup() {

  const name = prompt('اسم المجموعة الجديد:');

  if (name) {

    const list = document.getElementById('groupsList');

    if (list) {

      const d = document.createElement('div');

      d.className = 'group-item';

      d.innerHTML = `

                 <div class="group-icon">👥</div>

                 <div>

                   <div style="font-weight:bold;">${name}</div>

                   <div style="font-size:0.8rem; opacity:0.7">عضو جديد</div>

                 </div>`;

      list.appendChild(d);

    }

  }

}

