// Enhanced Community Social Media Features
class CommunitySocialManager {
  constructor() {
    this.posts = JSON.parse(localStorage.getItem('community_posts') || '[]');
    this.stories = JSON.parse(localStorage.getItem('community_stories') || '[]');
    this.currentUser = this.getCurrentUser();
    this.init();
  }

  init() {
    this.loadCommunityPosts();
    this.loadCommunityStories();
    this.updateCommunityUserAvatar();
    this.setupCommunityEventListeners();
    this.startDailyAyah();
    // Update visibility based on login status
    this.updateCreatePostVisibility();
    // Add sample data for public view
    this.addSampleData();
  }

  getCurrentUser() {
    const username = localStorage.getItem('ramadanUser') || 'ضيف';
    let avatar = localStorage.getItem('ramadanUserAvatar') || 'https://ui-avatars.com/api/?name=Guest&background=random';
    const email = localStorage.getItem('currentUserEmail') || '';

    // Validate avatar URL
    if (avatar && avatar.startsWith('data:image/')) {
      // Return a placeholder for now, validation will happen in UI
      return { username, avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(username) + '&background=random', email };
    } else if (avatar && (avatar.startsWith('http') || avatar.startsWith('//'))) {
      return { username, avatar, email };
    } else {
      return { username, avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(username) + '&background=random', email };
    }
  }

  updateCommunityUserAvatar() {
    const avatarElements = [
      document.getElementById('communityPostCreatorAvatar'),
      document.getElementById('cp-user-avatar')
    ];

    avatarElements.forEach(element => {
      if (element && this.currentUser.avatar) {
        element.src = this.currentUser.avatar;
      }
    });

    // Update user info
    const userNameElement = document.getElementById('cp-user-name');
    if (userNameElement) {
      userNameElement.textContent = this.currentUser.username;
    }
  }

  setupCommunityEventListeners() {
    // Show/hide create post box based on login status
    this.updateCreatePostVisibility();
    
    // Setup drag and drop for community media upload
    const uploadAreas = document.querySelectorAll('.community-upload-area');
    uploadAreas.forEach(area => {
      if (area) {
        area.addEventListener('dragover', this.handleDragOver.bind(this));
        area.addEventListener('drop', this.handleDrop.bind(this));
        area.addEventListener('dragleave', this.handleDragLeave.bind(this));
      }
    });
  }

  updateCreatePostVisibility() {
    const createPostBox = document.getElementById('createPostBox');
    if (!createPostBox) return;

    if (this.currentUser.username === 'ضيف') {
      // Hide create post box for guests
      createPostBox.style.display = 'none';
      
      // Show login prompt
      const feedContainer = document.getElementById('communityPostsFeed');
      if (feedContainer && !feedContainer.querySelector('.login-prompt')) {
        const loginPrompt = document.createElement('div');
        loginPrompt.className = 'login-prompt';
        loginPrompt.innerHTML = `
          <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px; margin-bottom: 2rem;">
            <i class="fas fa-user-plus" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
            <h3 style="margin-bottom: 1rem;">انضم لمجتمع الخير</h3>
            <p style="margin-bottom: 1rem;">سجل دخولك لمشاركة أفكارك وخواطرك مع المجتمع</p>
            <button onclick="showPage('home')" style="background: white; color: #667eea; border: none; padding: 0.8rem 2rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
              تسجيل الدخول
            </button>
          </div>
        `;
        feedContainer.insertBefore(loginPrompt, feedContainer.firstChild);
      }
    } else {
      // Show create post box for logged in users
      createPostBox.style.display = 'block';
      
      // Remove login prompt if exists
      const loginPrompt = document.querySelector('.login-prompt');
      if (loginPrompt) {
        loginPrompt.remove();
      }
    }
  }

  addSampleData() {
    // Add sample posts if no posts exist (for public view)
    if (this.posts.length === 0) {
      const samplePosts = [
        {
          id: Date.now() - 10000,
          username: 'أحمد محمود',
          userAvatar: 'https://ui-avatars.com/api/?name=Ahmed&background=1a472a&color=fff',
          text: 'الحمد لله الذي بلّغنا رمضان 🌙 أسأل الله أن يتقبل منا صيامنا وقيامنا وصالح أعمالنا',
          media: null,
          likes: ['عمر علي', 'فاطمة محمد'],
          comments: [
            {
              id: Date.now() - 5000,
              username: 'عمر علي',
              userAvatar: 'https://ui-avatars.com/api/?name=Omar&background=d4af37&color=fff',
              text: 'آمين، تقبل الله منا ومنكم',
              createdAt: new Date().toISOString()
            }
          ],
          shares: 5,
          createdAt: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: Date.now() - 20000,
          username: 'فاطمة محمد',
          userAvatar: 'https://ui-avatars.com/api/?name=Fatima&background=2d5a3d&color=fff',
          text: 'قال رسول الله ﷺ: "من صام رمضان إيماناً واحتساباً غفر له ما تقدم من ذنبه"',
          media: {
            type: 'image',
            data: 'https://picsum.photos/seed/ramadan1/600/400.jpg',
            name: 'ramadan.jpg'
          },
          likes: ['أحمد محمود', 'خالد سعيد', 'مريم أحمد'],
          comments: [],
          shares: 12,
          createdAt: new Date(Date.now() - 7200000).toISOString()
        },
        {
          id: Date.now() - 30000,
          username: 'عمر علي',
          userAvatar: 'https://ui-avatars.com/api/?name=Omar&background=8b4513&color=fff',
          text: 'لا تنسوا فضل السحور في رمضان 🌅',
          media: {
            type: 'image',
            data: 'https://picsum.photos/seed/suhoor/600/400.jpg',
            name: 'suhoor.jpg'
          },
          likes: ['مريم أحمد'],
          comments: [],
          shares: 8,
          createdAt: new Date(Date.now() - 10800000).toISOString()
        }
      ];

      this.posts = samplePosts;
      this.saveCommunityPosts();
      this.loadCommunityPosts();
    }

    // Don't add sample stories - stories feature removed
  }

  // Clean expired stories (only called manually, not on refresh)
  cleanExpiredStories() {
    const now = new Date();
    const beforeLength = this.stories.length;
    this.stories = this.stories.filter(story => {
      const expiresAt = new Date(story.expiresAt);
      return expiresAt > now;
    });
    if (this.stories.length < beforeLength) {
      this.saveCommunityStories();
      this.loadCommunityStories(); // Only refresh when actually cleaning
    }
  }

  // Story Functions
  openStoryCreator() {
    if (!this.checkLogin()) return;

    const modal = this.createCommunityMediaModal('story');
    document.body.appendChild(modal);
    modal.style.display = 'flex';
  }

  createCommunityStory(mediaFile, caption = '') {
    const story = {
      id: Date.now(),
      username: this.currentUser.username,
      userAvatar: this.currentUser.avatar,
      media: mediaFile,
      caption: caption,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };

    this.stories.unshift(story);
    this.saveCommunityStories();
    this.loadCommunityStories();
    this.showNotification('تم إضافة القصة بنجاح! 📖', 'success');
  }

  loadCommunityStories() {
    // Don't clean expired stories on refresh - keep all stories
    const container = document.getElementById('communityStoriesContainer');
    if (!container) return;

    container.innerHTML = '';

    // Add "Add Story" button
    const addButton = document.createElement('div');
    addButton.className = 'story-item add-story';
    addButton.onclick = () => this.openStoryCreator();
    addButton.innerHTML = `
      <div class="story-avatar">
        <i class="fas fa-plus"></i>
      </div>
      <div class="story-username">إضافة قصة</div>
    `;
    container.appendChild(addButton);

    // Add all stories (including expired ones)
    this.stories.forEach(story => {
      const storyElement = this.createCommunityStoryElement(story);
      container.appendChild(storyElement);
    });
  }

  createCommunityStoryElement(story) {
    const div = document.createElement('div');
    div.className = 'community-story-item';
    div.onclick = () => this.viewCommunityStory(story);

    // Check if story has image with "GU" text
    const hasGuImage = story.media && story.media.type === 'image' && story.media.data.includes('GU');

    div.innerHTML = `
            <div class="community-story-avatar">
                <img src="${story.userAvatar}" alt="${story.username}">
                ${hasGuImage ? '<div class="gu-badge">GU</div>' : ''}
            </div>
            <div class="community-story-username">${story.username}</div>
            <div class="story-views-indicator">👁️ ${story.views ? story.views.length : 0}</div>
        `;

    return div;
  }

  viewCommunityStory(story) {
    // Increment view count
    if (!story.views) {
      story.views = [];
    }
    if (!story.views.includes(this.currentUser.username)) {
      story.views.push(this.currentUser.username);
      this.saveCommunityStories();
      // Don't refresh stories on view - keep all stories visible
    }

    const viewer = document.createElement('div');
    viewer.className = 'story-viewer';
    viewer.style.display = 'flex';

    // Check if story has image with "GU" text
    const hasGuImage = story.media && story.media.type === 'image' && story.media.data.includes('GU');

    // Check if story is expired
    const isExpired = new Date() > new Date(story.expiresAt);
    const expiredText = isExpired ? '<div style="position: absolute; top: 1rem; right: 1rem; background: rgba(255,0,0,0.8); color: white; padding: 0.5rem; border-radius: 0.5rem; font-size: 0.8rem;">منتهية</div>' : '';

    viewer.innerHTML = `
            <div class="story-content">
                <div class="story-progress">
                    <div class="story-progress-bar" id="communityStoryProgress"></div>
                </div>
                <div class="story-info">
                    <img src="${story.userAvatar}" alt="${story.username}" class="story-user-avatar">
                    <div>
                        <div class="story-user-name">${story.username}</div>
                        <div class="story-time">${this.formatTime(story.createdAt)}</div>
                        <div class="story-views">👁️ ${story.views ? story.views.length : 0} مشاهدة</div>
                    </div>
                </div>
                ${story.media.type === 'image' ?
        `<img src="${story.media.data}" alt="Story" style="max-width: 100%; max-height: 70vh; object-fit: contain;">` :
        `<video src="${story.media.data}" autoplay controls style="max-width: 100%; max-height: 70vh; object-fit: contain;"></video>`
      }
                ${story.caption ? `<div style="position: absolute; bottom: 2rem; left: 1rem; right: 1rem; color: white; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,0.8); font-size: 0.9rem;">${story.caption}</div>` : ''}
                ${hasGuImage ? '<div style="position: absolute; top: 1rem; left: 1rem; background: rgba(0,0,0,0.7); color: white; padding: 0.5rem; border-radius: 0.5rem; font-size: 0.8rem;">GU</div>' : ''}
                ${expiredText}
                
                <!-- Navigation buttons -->
                <button class="story-nav-btn story-prev" onclick="communitySocialManager.navigateStory(-1)" ${!this.hasPreviousStory() ? 'disabled' : ''}>
                    <i class="fas fa-chevron-right"></i>
                </button>
                <button class="story-nav-btn story-next" onclick="communitySocialManager.navigateStory(1)" ${!this.hasNextStory() ? 'disabled' : ''}>
                    <i class="fas fa-chevron-left"></i>
                </button>
                
                <button class="close-story" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

    // Add to page
    document.body.appendChild(viewer);

    // Auto-close after 10 seconds
    setTimeout(() => {
      if (viewer.parentNode) {
        viewer.remove();
      }
    }, 10000);

    // Set current story for navigation
    this.currentStoryIndex = this.stories.findIndex(s => s.id === story.id);
  }

  hasPreviousStory() {
    return this.currentStoryIndex > 0;
  }

  hasNextStory() {
    return this.currentStoryIndex < this.stories.length - 1;
  }

  navigateStory(direction) {
    // Close current story viewer
    const currentViewer = document.querySelector('.story-viewer');
    if (currentViewer) {
      currentViewer.remove();
    }

    if (direction === -1 && this.hasPreviousStory()) {
      this.currentStoryIndex--;
    } else if (direction === 1 && this.hasNextStory()) {
      this.currentStoryIndex++;
    } else {
      return;
    }

    // Open next/previous story
    this.viewCommunityStory(this.stories[this.currentStoryIndex]);
  }

  startCommunityStoryProgress() {
    let width = 0;
    const progressBar = document.getElementById('communityStoryProgress');
    if (!progressBar) return;

    const interval = setInterval(() => {
      width += 2;
      progressBar.style.width = width + '%';
      if (width >= 100) clearInterval(interval);
    }, 100);
  }

  // Post Functions
  async publishCommunityPost() {
    const text = document.getElementById('communityPostText').value.trim();
    const preview = document.getElementById('communityUploadPreview');
    const imagePreview = document.getElementById('communityImagePreview');
    const videoPreview = document.getElementById('communityVideoPreview');

    if (!text && !this.currentCommunityMediaFile) {
      this.showNotification('الرجاء إضافة نص أو وسائط للمنشور', 'error');
      return;
    }

    let media = null;
    if (this.currentCommunityMediaFile) {
      const reader = new FileReader();
      media = await new Promise((resolve) => {
        reader.onload = async (e) => {
          let mediaData = e.target.result;

          // Use already compressed image from preview if available
          if (this.currentCommunityMediaFile && this.currentCommunityMediaFile.type && this.currentCommunityMediaFile.type.startsWith('image/') && imagePreview && imagePreview.src) {
            mediaData = imagePreview.src;
          }

          // Final compression check
          if (mediaData.length > 10000) { // 10KB final limit (maximum aggressive)
            console.log('Final compression check, length:', mediaData.length);
            try {
              const compressedData = await this.compressImageData(mediaData);
              console.log('Final compressed to:', compressedData.length);
              mediaData = compressedData;
            } catch (error) {
              console.error('Final compression failed:', error);
            }
          }

          resolve({
            type: this.currentCommunityMediaFile && this.currentCommunityMediaFile.type && this.currentCommunityMediaFile.type.startsWith('image/') ? 'image' : 'video',
            data: mediaData,
            name: this.currentCommunityMediaFile ? this.currentCommunityMediaFile.name : 'unknown',
            size: this.currentCommunityMediaFile ? this.currentCommunityMediaFile.size : 0
          });
        };
        reader.readAsDataURL(this.currentCommunityMediaFile);
      });
    }

    const post = {
      id: Date.now(),
      username: this.currentUser.username,
      userAvatar: this.currentUser.avatar,
      text: text,
      media: media,
      likes: [],
      comments: [],
      shares: 0,
      createdAt: new Date().toISOString()
    };

    this.posts.unshift(post);
    this.saveCommunityPosts();
    this.loadCommunityPosts();

    // Update user statistics
    this.updateUserStatistics();

    // Clear form
    document.getElementById('communityPostText').value = '';
    if (preview) preview.style.display = 'none';
    imagePreview.style.display = 'none';
    videoPreview.style.display = 'none';
    this.currentCommunityMediaFile = null;

    this.showNotification('تم نشر المنشور بنجاح! 🎉', 'success');
  }

  loadCommunityPosts() {
    const container = document.getElementById('communityPostsFeed');
    if (!container) return;

    container.innerHTML = '';

    // Load posts from localStorage (public storage - available to everyone)
    const savedPosts = localStorage.getItem('community_posts');
    if (savedPosts) {
      this.posts = JSON.parse(savedPosts);
    }

    if (this.posts.length === 0) {
      container.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: #666; background: white; border-radius: 12px;">
                    <i class="fas fa-comments" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                    <p style="font-size: 1.1rem;">لا توجد منشورات بعد</p>
                    <p style="font-size: 0.9rem; margin-top: 0.5rem;">كن أول من يشارك في مجتمع الخير!</p>
                </div>
            `;
      return;
    }

    // Sort posts by date (newest first)
    this.posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Display all posts for everyone
    this.posts.forEach(post => {
      const postElement = this.createCommunityPostElement(post);
      container.appendChild(postElement);
    });

    // Update user statistics only if logged in
    if (this.currentUser.username !== 'ضيف') {
      this.updateUserStatistics();
    }
  }

  createCommunityPostElement(post) {
    const div = document.createElement('div');
    div.className = 'community-post-card';

    // Check if this is the current user's post
    const isCurrentUserPost = post.username === this.currentUser.username;

    const mediaHtml = post.media ? `
            <div class="community-post-media">
                ${post.media.type === 'image' ?
        `<div style="position: relative;">
            <img src="${post.media.data}" alt="Post image" loading="lazy" 
                 onclick="communitySocialManager.openImageModal('${post.media.data}')" 
                 style="cursor: pointer; width: 100%; max-height: 400px; object-fit: contain; border-radius: 8px; display: block;"
                 onerror="console.error('Image failed to load:', this.src); this.style.display='none'; this.parentElement.innerHTML='<div style=\\'padding: 2rem; text-align: center; color: #666;\\'>فشل تحميل الصورة</div>';">
            <button class="image-download-btn" onclick="communitySocialManager.downloadImage('${post.media.data}', '${post.username}')" 
                    style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; border: none; 
                           border-radius: 5px; padding: 8px 12px; cursor: pointer; font-size: 12px; z-index: 10;">
                <i class="fas fa-download"></i> تحميل
            </button>
        </div>` :
        `<!-- Videos disabled -->`
      }
            </div>
        ` : '';

    const isLiked = post.likes && post.likes.includes && post.likes.includes(this.currentUser.username);

    div.innerHTML = `
            <div class="community-post-header">
                <img src="${post.userAvatar}" alt="${post.username}" class="community-post-avatar">
                <div class="community-post-info">
                    <div class="community-post-name">${post.username}</div>
                    <div class="community-post-time">${this.formatTime(post.createdAt)}</div>
                </div>
                ${isCurrentUserPost ? `
                    <button class="community-post-delete-btn" onclick="communitySocialManager.deleteCommunityPost(${post.id})" 
                            title="حذف المنشور" style="background: #ff4444; color: white; border: none; 
                                   border-radius: 50%; width: 30px; height: 30px; cursor: pointer; 
                                   display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-trash" style="font-size: 12px;"></i>
                    </button>
                ` : ''}
            </div>
            <div class="community-post-content">
                ${post.text ? `<div class="community-post-text">${post.text}</div>` : ''}
                ${mediaHtml}
            </div>
            <div class="community-post-actions">
                <button class="community-post-action-btn ${isLiked ? 'liked' : ''}" onclick="communitySocialManager.toggleCommunityLike(${post.id})">
                    <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
                    <span>${post.likes ? post.likes.length : 0}</span>
                </button>
                <button class="community-post-action-btn" onclick="communitySocialManager.toggleCommunityComments(${post.id})">
                    <i class="far fa-comment"></i>
                    <span>${post.comments ? post.comments.length : 0}</span>
                </button>
                <button class="community-post-action-btn" onclick="communitySocialManager.shareCommunityPost(${post.id})">
                    <i class="fas fa-share"></i>
                    <span>${post.shares || 0}</span>
                </button>
            </div>
            <div class="community-post-stats">
                ${post.likes && post.likes.length > 0 ? `❤️ ${post.likes.length} إعجاب` : ''}
                ${post.comments && post.comments.length > 0 ? ` • 💬 ${post.comments.length} تعليق` : ''}
                ${post.shares > 0 ? ` • 🔄 ${post.shares} مشاركة` : ''}
            </div>
            <div class="community-comments-section" id="community-comments-${post.id}" style="display: none;">
                <div class="comments-list">
                    ${post.comments ? post.comments.map(comment => this.createCommunityCommentElement(comment)).join('') : ''}
                </div>
                <div class="community-comment-input-area">
                    <input type="text" class="community-comment-input" placeholder="أضف تعليق..." id="community-comment-input-${post.id}">
                    <button class="community-comment-btn" onclick="communitySocialManager.addCommunityComment(${post.id})">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

    return div;
  }

  createCommunityCommentElement(comment) {
    return `
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.75rem;">
                <img src="${comment.userAvatar}" alt="${comment.username}" style="width: 30px; height: 30px; border-radius: 50%; object-fit: cover;">
                <div style="flex: 1; background: #f8f9fa; padding: 0.5rem 0.75rem; border-radius: 12px;">
                    <div style="font-weight: 600; font-size: 0.85rem; margin-bottom: 0.25rem;">${comment.username}</div>
                    <div style="font-size: 0.9rem;">${comment.text}</div>
                </div>
            </div>
        `;
  }

  toggleCommunityLike(postId) {
    const post = this.posts.find(p => p.id === postId);
    if (!post) return;

    const username = this.currentUser.username;
    const likeIndex = post.likes.indexOf(username);

    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(username);
    }

    this.saveCommunityPosts();
    this.loadCommunityPosts();

    // Update user statistics
    this.updateUserStatistics();
  }

  toggleCommunityComments(postId) {
    const commentsSection = document.getElementById(`community-comments-${postId}`);
    if (commentsSection) {
      commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
    }
  }

  addCommunityComment(postId) {
    const input = document.getElementById(`community-comment-input-${postId}`);
    const text = input.value.trim();

    if (!text) return;

    const post = this.posts.find(p => p.id === postId);
    if (!post) return;

    const comment = {
      id: Date.now(),
      username: this.currentUser.username,
      userAvatar: this.currentUser.avatar,
      text: text,
      createdAt: new Date().toISOString()
    };

    post.comments.push(comment);
    this.saveCommunityPosts();
    this.loadCommunityPosts();

    // Update user statistics
    this.updateUserStatistics();

    // Reopen comments section
    setTimeout(() => {
      const commentsSection = document.getElementById(`community-comments-${postId}`);
      if (commentsSection) commentsSection.style.display = 'block';
    }, 100);
  }

  shareCommunityPost(postId) {
    const post = this.posts.find(p => p.id === postId);
    if (!post) return;

    post.shares++;
    this.saveCommunityPosts();
    this.loadCommunityPosts();

    // Update user statistics
    this.updateUserStatistics();

    // Copy to clipboard
    const shareText = `${post.username}: ${post.text || 'منشور مع وسائط'}`;
    navigator.clipboard.writeText(shareText).then(() => {
      this.showNotification('تم نسخ رابط المشاركة! 📋', 'success');
    });
  }

  // Delete post function
  deleteCommunityPost(postId) {
    if (confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
      this.posts = this.posts.filter(p => p.id !== postId);
      this.saveCommunityPosts();
      this.loadCommunityPosts();

      // Update user statistics
      this.updateUserStatistics();

      this.showNotification('تم حذف المنشور بنجاح! 🗑️', 'success');
    }
  }

  // Download image function
  downloadImage(imageData, username) {
    try {
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = imageData;
      link.download = `${username}_image_${Date.now()}.jpg`;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      this.showNotification('تم بدء تحميل الصورة! 📥', 'success');
    } catch (error) {
      console.error('Error downloading image:', error);
      this.showNotification('فشل تحميل الصورة', 'error');
    }
  }

  // Close image modal function
  closeImageModal(button) {
    const modal = button.closest('.modal-overlay');
    if (modal) {
      modal.remove();
    }
  }

  // Update user statistics
  updateUserStatistics() {
    if (!this.currentUser) return;

    const username = this.currentUser.username;

    // Count user posts
    const userPosts = this.posts.filter(p => p.username === username);
    const postsCount = userPosts.length;

    // Count total likes received
    const totalLikes = userPosts.reduce((acc, post) => acc + (post.likes ? post.likes.length : 0), 0);

    // Count total comments received
    const totalComments = userPosts.reduce((acc, post) => acc + (post.comments ? post.comments.length : 0), 0);

    // Count total shares received
    const totalShares = userPosts.reduce((acc, post) => acc + (post.shares || 0), 0);

    // Update UI elements if they exist
    const postsCountEl = document.getElementById('user-posts-count');
    const likesCountEl = document.getElementById('user-likes-count');
    const commentsCountEl = document.getElementById('user-comments-count');
    const sharesCountEl = document.getElementById('user-shares-count');

    if (postsCountEl) postsCountEl.textContent = postsCount;
    if (likesCountEl) likesCountEl.textContent = totalLikes;
    if (commentsCountEl) commentsCountEl.textContent = totalComments;
    if (sharesCountEl) sharesCountEl.textContent = totalShares;

    // Save statistics to localStorage
    const userStats = {
      username: username,
      postsCount: postsCount,
      likesCount: totalLikes,
      commentsCount: totalComments,
      sharesCount: totalShares,
      lastUpdated: new Date().toISOString()
    };

    localStorage.setItem(`user_stats_${username}`, JSON.stringify(userStats));

    console.log(`📊 Updated statistics for ${username}:`, userStats);
  }

  // Open image modal function
  openImageModal(imageSrc) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    `;

    modal.innerHTML = `
      <div style="position: relative; max-width: 90%; max-height: 90vh;">
        <img src="${imageSrc}" alt="Modal image"
          style="max-width: 100%; max-height: 90vh; object-fit: contain; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);"
          onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\\'padding: 2rem; text-align: center; color: #666;\\'>فشل تحميل الصورة</div>';">
        <button class="close-btn" onclick="event.stopPropagation(); communitySocialManager.closeImageModal(this)" style="position: absolute; top: 1rem; left: 1rem; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 50%; width: 40px; height: 40px; cursor: pointer; font-size: 18px;">×</button>
      </div>
    `;

    // Close modal on click
    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    };

    // Add to page
    document.body.appendChild(modal);
  }

  // Media Upload Functions
  handleCommunityFileUpload(input, type) {
    const file = input.files[0];
    if (!file) return;

    // Check file size limits - INCREASED TO MAXIMUM
    const maxSizeImage = 15 * 1024 * 1024; // 15MB for images (increased from 500KB)
    const maxSizeVideo = 100 * 1024 * 1024; // 100MB for videos (increased from 1MB)

    if (file.type.startsWith('image/') && file.size > maxSizeImage) {
      this.showNotification('حجم الصورة كبير جداً! الحد الأقصى 15 ميجابايت', 'error');
      input.value = '';
      return;
    }

    if (file.type.startsWith('video/') && file.size > maxSizeVideo) {
      this.showNotification('حجم الفيديو كبير جداً! الحد الأقصى 100 ميجابايت', 'error');
      input.value = '';
      return;
    }

    // Check available storage space - INCREASED STORAGE
    const currentStorage = JSON.stringify(localStorage).length;
    const maxStorage = 50 * 1024 * 1024; // 50MB total limit (increased from 2MB)
    const estimatedNewSize = file.size * 1.5; // Account for base64 encoding overhead

    if (currentStorage + estimatedNewSize > maxStorage) {
      this.showNotification('مساحة التخزين ممتلئة! سيتم حذف المنشورات القديمة', 'warning');
      this.clearOldPosts();
    }

    const preview = document.getElementById('communityUploadPreview');
    const imagePreview = document.getElementById('communityImagePreview');
    const videoPreview = document.getElementById('communityVideoPreview');

    preview.style.display = 'block';
    imagePreview.style.display = 'none';
    videoPreview.style.display = 'none';

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          // Compress image if too large
          const compressedData = await this.compressImageBeforeUpload(e.target.result);
          imagePreview.src = compressedData;
          imagePreview.style.display = 'block';
        } catch (error) {
          console.error('Error compressing image in preview:', error);
          imagePreview.src = e.target.result;
          imagePreview.style.display = 'block';
        }
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith('video/')) {
      // Disable video uploads - show notification
      this.showNotification('عذراً، رفع الفيديوهات غير متاح حالياً. يرجى رفع الصور فقط', 'error');
      input.value = ''; // Clear the input
      return; // Exit early for videos
    }

    this.currentCommunityMediaFile = file;
  }

  // Clear old posts to make space - INCREASED LIMITS
  clearOldPosts() {
    const postsToKeep = 20; // Increased from 5 to 20
    if (this.posts.length > postsToKeep) {
      this.posts = this.posts.slice(0, postsToKeep);
      this.saveCommunityPosts();
      this.showNotification(`تم حذف ${this.posts.length - postsToKeep} منشور قديم`, 'info');
    }
  }

  // Compress image before upload - ADJUSTED FOR LARGER FILES
  compressImageBeforeUpload(dataUrl) {
    try {
      console.log('Compressing image before upload, original length:', dataUrl.length);

      // If image is too large, create a compressed version
      if (dataUrl && dataUrl.length > 50000) { // 50KB limit
        console.warn('Image large, compressing...');
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            let width = img.width;
            let height = img.height;
            const maxSize = 600; // Max dimension

            // Calculate new dimensions
            if (width > height && width > maxSize) {
              height = (height * maxSize) / width;
              width = maxSize;
            } else if (height > maxSize) {
              width = (width * maxSize) / height;
              height = maxSize;
            }

            canvas.width = width;
            canvas.height = height;

            // Draw and compress with low quality
            ctx.drawImage(img, 0, 0, width, height);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.5); // Low quality
            console.log('Compressed from', dataUrl.length, 'to', compressedDataUrl.length);
            resolve(compressedDataUrl);
          };
          img.onerror = () => {
            console.error('Image loading failed during compression');
            resolve(dataUrl);
          };
          img.src = dataUrl;
        });
      }

      console.log('Image size OK, no compression needed');
      return dataUrl;
    } catch (error) {
      console.error('Error compressing image:', error);
      return dataUrl;
    }
  }

  // Compress image data before upload - ADJUSTED FOR LARGER FILES
  compressImageData(dataUrl) {
    try {
      console.log('Compressing image data, original length:', dataUrl.length);

      // If image is too large, create a compressed version
      if (dataUrl && dataUrl.length > 10000) { // 10KB limit (maximum aggressive)
        console.warn('Image data too large, compressing...');
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            let width = img.width;
            let height = img.height;
            const maxSize = 100; // Very small max dimension

            // Calculate new dimensions
            if (width > height && width > maxSize) {
              height = (height * maxSize) / width;
              width = maxSize;
            } else if (height > maxSize) {
              width = (width * maxSize) / height;
              height = maxSize;
            }

            canvas.width = width;
            canvas.height = height;

            // Draw and compress with very low quality
            ctx.drawImage(img, 0, 0, width, height);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.01); // Maximum low quality
            console.log('Compressed from', dataUrl.length, 'to', compressedDataUrl.length);
            resolve(compressedDataUrl);
          };
          img.onerror = () => {
            console.error('Image loading failed during compression');
            resolve(dataUrl);
          };
          img.src = dataUrl;
        });
      }

      console.log('Image data size OK, no compression needed');
      return dataUrl;
    } catch (error) {
      console.error('Error compressing image data:', error);
      return dataUrl;
    }
  }

  clearCommunityUpload() {
    const preview = document.getElementById('communityUploadPreview');
    const imagePreview = document.getElementById('communityImagePreview');
    const videoPreview = document.getElementById('communityVideoPreview');
    const textArea = document.getElementById('communityPostText');

    if (preview) preview.style.display = 'none';
    if (imagePreview) imagePreview.style.display = 'none';
    if (videoPreview) videoPreview.style.display = 'none';
    if (textArea) textArea.value = '';

    this.currentCommunityMediaFile = null;
    this.showNotification('تم مسح المحتوى', 'info');
  }

  createCommunityMediaModal(type) {
    const modal = document.createElement('div');
    modal.className = 'media-modal';

    const title = type === 'image' ? 'إضافة صورة' :
      type === 'video' ? 'إضافة فيديو' : 'إضافة قصة';

    modal.innerHTML = `
      < div class="media-modal-content" >
                <h3>${title} 📸</h3>
                <div class="media-upload-area" id="communityUploadArea">
                    <i class="fas fa-cloud-upload-alt upload-icon"></i>
                    <p class="upload-text">اسحب وأفلت الملف هنا أو انقر للاختيار</p>
                    <button class="upload-btn" onclick="document.getElementById('communityMediaInput').click()">اختر ملف</button>
                    <input type="file" id="communityMediaInput" accept="${type === 'video' ? 'video/*' : 'image/*'}" style="display: none;" onchange="communitySocialManager.handleCommunityMediaSelect(this, '${type}')">
                </div>
                <div id="communityMediaPreview" style="margin: 1rem 0; display: none;">
                    <img id="communityPreviewImage" style="max-width: 100%; border-radius: 8px;">
                    <video id="communityPreviewVideo" controls style="max-width: 100%; border-radius: 8px;"></video>
                    ${type === 'story' ? `
                        <textarea id="communityStoryCaption" placeholder="أضف تعليق للقصة..." style="width: 100%; margin-top: 1rem; padding: 0.5rem; border: 1px solid #ddd; border-radius: 8px;"></textarea>
                    ` : ''}
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                    <button class="upload-btn" style="background: #ccc;" onclick="this.closest('.media-modal').remove()">إلغاء</button>
                    <button class="upload-btn" id="communityUploadBtn" onclick="communitySocialManager.uploadCommunityMedia('${type}')" style="display: none;">رفع</button>
                </div>
            </div >
      `;

    return modal;
  }

  handleCommunityMediaSelect(input, type) {
    const file = input.files[0];
    if (!file) return;

    const preview = document.getElementById('communityMediaPreview');
    const imagePreview = document.getElementById('communityPreviewImage');
    const videoPreview = document.getElementById('communityPreviewVideo');
    const uploadBtn = document.getElementById('communityUploadBtn');

    preview.style.display = 'block';
    imagePreview.style.display = 'none';
    videoPreview.style.display = 'none';

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreview.src = e.target.result;
        imagePreview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith('video/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        videoPreview.src = e.target.result;
        videoPreview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }

    uploadBtn.style.display = 'inline-block';
    this.currentCommunityMediaFile = file;
  }

  async uploadCommunityMedia(type) {
    if (!this.currentCommunityMediaFile) return;

    const reader = new FileReader();
    const mediaData = await new Promise((resolve) => {
      reader.onload = (e) => {
        resolve({
          type: this.currentCommunityMediaFile.type.startsWith('image/') ? 'image' : 'video',
          data: e.target.result,
          name: this.currentCommunityMediaFile.name
        });
      };
      reader.readAsDataURL(this.currentCommunityMediaFile);
    });

    if (type === 'story') {
      const caption = document.getElementById('communityStoryCaption')?.value || '';
      this.createCommunityStory(mediaData, caption);
    } else {
      // For image/video posts, add to post creator
      document.querySelector('.media-modal').remove();
      this.currentCommunityMediaFile = mediaData;

      // Show preview in post creator
      const preview = document.getElementById('communityUploadPreview');
      const imagePreview = document.getElementById('communityImagePreview');
      const videoPreview = document.getElementById('communityVideoPreview');

      if (preview) preview.style.display = 'block';

      if (mediaData.type === 'image' && imagePreview) {
        imagePreview.src = mediaData.data;
        imagePreview.style.display = 'block';
      } else if (mediaData.type === 'video' && videoPreview) {
        videoPreview.src = mediaData.data;
        videoPreview.style.display = 'block';
      }
    }
  }

  // Drag and Drop Handlers
  handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  }

  handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
  }

  handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const input = e.currentTarget.querySelector('input[type="file"]');
      if (input) {
        input.files = files;
        input.dispatchEvent(new Event('change'));
      }
    }
  }

  // Utility Functions
  formatTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'الآن';
    if (minutes < 60) return `منذ ${minutes} دقيقة`;
    if (hours < 24) return `منذ ${hours} ساعة`;
    if (days < 7) return `منذ ${days} يوم`;

    return date.toLocaleDateString('ar-SA');
  }

  checkLogin() {
    if (!this.currentUser.username || this.currentUser.username === 'ضيف') {
      this.showNotification('الرجاء تسجيل الدخول أولاً 🔐', 'error');
      return false;
    }
    return true;
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification - ${type} `;
    notification.textContent = message;
    notification.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50 %;
    transform: translateX(-50 %);
    padding: 1rem 2rem;
    border - radius: 8px;
    color: white;
    font - weight: 600;
    z - index: 10001;
    animation: slideDown 0.3s ease;
    `;

    const colors = {
      success: '#27ae60',
      error: '#e74c3c',
      info: '#3498db',
      warning: '#f39c12'
    };

    notification.style.background = colors[type] || colors.info;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideUp 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  saveCommunityPosts() {
    try {
      // Check storage quota before saving - INCREASED STORAGE
      const storageSize = JSON.stringify(this.posts).length;
      const maxSize = 50 * 1024 * 1024; // 50MB limit (increased from 2MB)

      if (storageSize > maxSize) {
        console.warn('Posts data too large, optimizing...');
        this.optimizePostsData();
      }

      localStorage.setItem('community_posts', JSON.stringify(this.posts));
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded, clearing old posts');
        // Emergency cleanup - keep only 10 most recent posts without media
        this.posts = this.posts.slice(0, 10).map(post => ({
          ...post,
          media: null
        }));
        localStorage.setItem('community_posts', JSON.stringify(this.posts));
        this.showNotification('تم تنظيف التخزين بشكل طارئ', 'warning');
      } else {
        console.error('Error saving posts:', error);
      }
    }
  }

  // Optimize posts data to reduce storage size - ADJUSTED FOR LARGER FILES
  optimizePostsData() {
    // Keep only most recent 30 posts (increased from 8)
    this.posts = this.posts.slice(0, 30);

    // Compress image data in posts
    this.posts.forEach(post => {
      if (post.media && post.media.type === 'image') {
        post.media.data = this.compressImageData(post.media.data);
      }
    });

    console.log('Posts data optimized');
  }

  // Compress image data - MORE AGGRESSIVE
  compressImageData(dataUrl) {
    try {
      // If data URL is too large, truncate it and use placeholder
      if (dataUrl.length > 300000) { // 300KB limit (reduced from 500KB)
        console.warn('Image too large, using compressed version');
        return 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A';
      }
      return dataUrl;
    } catch (error) {
      console.error('Error compressing image:', error);
      return dataUrl;
    }
  }

  saveCommunityStories() {
    localStorage.setItem('community_stories', JSON.stringify(this.stories));
  }

  // Daily Ayah System
  startDailyAyah() {
    this.updateDailyAyah();
    // Update every hour
    setInterval(() => this.updateDailyAyah(), 60 * 60 * 1000);
  }

  updateDailyAyah() {
    const lastUpdate = localStorage.getItem('community_ayah_last_update');
    const now = new Date();
    const today = now.toDateString(); // Get today's date string (e.g., "Mon Feb 24 2026")

    // Check if we already have an ayah for today
    const lastUpdateDate = lastUpdate ? new Date(lastUpdate) : null;
    const lastUpdateString = lastUpdateDate ? lastUpdateDate.toDateString() : '';

    // Only update if it's a new day
    if (lastUpdateString === today) {
      // Load today's ayah from localStorage
      const savedAyah = localStorage.getItem('community_daily_ayah');
      if (savedAyah) {
        this.displayDailyAyah(JSON.parse(savedAyah));
        return;
      }
    }

    // Get new ayah based on day of year for consistency
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / (1000 * 60 * 60 * 24));
    
    const ayahs = [
      { text: "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ", surah: "البقرة", ayah: 185 },
      { text: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", surah: "البقرة", ayah: 186 },
      { text: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ", surah: "البقرة", ayah: 183 },
      { text: "وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ", surah: "البقرة", ayah: 185 },
      { text: "فَمَن شَهِدَ مِنكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَن كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ", surah: "البقرة", ayah: 185 },
      { text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ", surah: "البقرة", ayah: 255 },
      { text: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ۚ إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ", surah: "غافر", ayah: 60 },
      { text: "وَمَا عَلَيْنَا إِلَّا الْبَلَاغُ الْمُبِينُ", surah: "يس", ayah: 17 },
      { text: "إِنَّمَا يَتَذَكَّرُ أُولُو الْأَلْبَابِ", surah: "الرعد", ayah: 19 },
      { text: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونَ", surah: "البقرة", ayah: 152 },
      { text: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", surah: "الطلاق", ayah: 2 },
      { text: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", surah: "البقرة", ayah: 153 },
      { text: "وَمَن يَعْمَلْ مِنَ الصَّالِحَاتِ مِن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ", surah: "النساء", ayah: 124 },
      { text: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا", surah: "البقرة", ayah: 286 },
      { text: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ", surah: "آل عمران", ayah: 139 },
      { text: "وَقُل رَّبِّ زِدْنِي عِلْمًا", surah: "طه", ayah: 114 },
      { text: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ", surah: "الحجرات", ayah: 10 },
      { text: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", surah: "البقرة", ayah: 121 },
      { text: "وَالَّذِينَ صَبَرُوا ابْتِغَاءَ وَجْهِ رَبِّهِمْ وَأَقَامُوا الصَّلَاةَ وَأَنفَقُوا مِمَّا رَزَقْنَاهُمْ سِرًّا وَعَلَانِيَةً", surah: "الرعد", ayah: 22 },
      { text: "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ", surah: "البقرة", ayah: 47 },
      { text: "وَاعْلَمُوا أَنَّ اللَّهَ يَعْلَمُ مَا فِي أَنفُسِكُمْ فَاحْذَرُوهُ", surah: "البقرة", ayah: 235 },
      { text: "وَمَا تَقَدَّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ", surah: "البقرة", ayah: 110 },
      { text: "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ", surah: "النحل", ayah: 90 },
      { text: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", surah: "الزلزلة", ayah: 7 },
      { text: "وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", surah: "الزلزلة", ayah: 8 },
      { text: "قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ", surah: "الأنعام", ayah: 162 },
      { text: "وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ", surah: "البقرة", ayah: 197 },
      { text: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا", surah: "العنكبوت", ayah: 69 },
      { text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", surah: "الشرح", ayah: 5 },
      { text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", surah: "الشرح", ayah: 6 }
    ];

    // Use day of year to select ayah consistently for each day
    const ayahIndex = dayOfYear % ayahs.length;
    const selectedAyah = ayahs[ayahIndex];

    localStorage.setItem('community_daily_ayah', JSON.stringify(selectedAyah));
    localStorage.setItem('community_ayah_last_update', now.toISOString());

    this.displayDailyAyah(selectedAyah);
  }

  displayDailyAyah(ayah) {
    const ayahContainer = document.getElementById('dailyVerseWidget');
    if (ayahContainer) {
      ayahContainer.innerHTML = `
      <div class="verse-text">${ayah.text}</div>
        <div class="verse-ref">سورة ${ayah.surah} - الآية ${ayah.ayah}</div>
    `;
    }
  }
}

// Initialize community social manager
const communitySocialManager = new CommunitySocialManager();

// Initialize daily ayah system on page load
document.addEventListener('DOMContentLoaded', function () {
  // Start the daily ayah system
  communitySocialManager.startDailyAyah();
  
  // Initialize statistics after a short delay
  setTimeout(() => {
    communitySocialManager.updateUserStatistics();
  }, 1000);
});

// Auto-clean expired stories every hour
setInterval(() => {
  if (communitySocialManager) {
    communitySocialManager.cleanExpiredStories();
  }
}, 60 * 60 * 1000); // 1 hour

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  communitySocialManager = new CommunitySocialManager();

  // Clean expired stories on load (but keep them visible)
  setTimeout(() => {
    const expiredCount = communitySocialManager.stories.filter(story =>
      new Date() > new Date(story.expiresAt)
    ).length;

    if (expiredCount > 0) {
      console.log(`Found ${expiredCount} expired stories (keeping them visible)`);
    }
  }, 1000);
});

// Global functions for HTML onclick handlers
function openStoryCreator() {
  if (communitySocialManager) {
    communitySocialManager.openStoryCreator();
  }
}

function publishCommunityPost() {
  if (communitySocialManager) {
    communitySocialManager.publishCommunityPost();
  }
}

function handleCommunityFileUpload(input, type) {
  if (communitySocialManager) {
    communitySocialManager.handleCommunityFileUpload(input, type);
  }
}

function clearCommunityUpload() {
  if (communitySocialManager) {
    communitySocialManager.clearCommunityUpload();
  }
}
