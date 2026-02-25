# 🌙 Ramadan Platform - Islamic Social Media Community

A comprehensive Islamic platform featuring a full-fledged social media community with Stories, Posts, Comments, and more.

## ✨ Features Implemented

### 🎯 Core Social Features
- **Stories (24-hour expiry)**: Post images/videos that auto-delete after 24 hours
- **Posts**: Share thoughts, images, and videos with the community
- **Comments**: Engage with posts through threaded comments
- **Likes**: React to posts with hearts
- **Share**: Native sharing support with clipboard fallback
- **Delete**: Post owners can delete their content

### 👤 User Profile System
- **Login/Registration**: Full user authentication
- **Profile Pictures**: Upload and display custom avatars
- **User Stats**: Track posts count and likes received
- **Persistent Storage**: All data saved in localStorage

### 📊 Analytics
- **PC Visit Tracking**: Counts visits from desktop computers
- **Real-time Stats**: Live updates for engagement metrics

### 📖 Daily Quranic Verse
- **Auto-updating**: New verse every day
- **High Quality**: Fetched from reliable API (api.alquran.cloud)
- **Cached**: Instant loading with localStorage caching

### 🎨 Design
- **Islamic Theme**: Green and gold color scheme
- **Responsive**: Works on all screen sizes
- **Arabic Typography**: Cairo for UI, Amiri for Quran text
- **Modern UI**: Stories carousel, interactive cards

## 🔧 Technical Stack

```
HTML5 + CSS3 + Vanilla JavaScript
├─ No frameworks required
├─ localStorage for data persistence
├─ Fetch API for Quranic verses
└─ FileReader API for image handling
```

## 📁 File Structure

```
رمضان/
├── index.html              # Main HTML file
├── style.css               # All styles including community
├── javescript.js           # Core platform logic
├── community_logic.js      # Social media features
├── دليل_الاستخدام.md       # Arabic user guide
├── ملخص_التحديثات.md       # Update summary
└── دليل_الاختبار.txt       # Quick test guide
```

## 🚀 Getting Started

1. **Open the Platform**
   ```
   Simply open index.html in any modern browser
   ```

2. **Register**
   - Click "🔐 دخول" in the top navigation
   - Fill in your details and optionally upload a profile picture

3. **Navigate to Community**
   - Click "👥 مجتمع الخير" in the menu

4. **Start Engaging**
   - Add your first Story by clicking "+ قصتي"
   - Create a post with text and/or media
   - Like, comment, and share others' posts

## 🐛 Bugs Fixed

### 1. Profile Picture Not Loading
**Issue**: User avatar wasn't displayed after login  
**Fix**: Updated `getCurrentUser()` to properly retrieve from localStorage

### 2. Question Marks Instead of Emojis
**Issue**: UTF-8 encoding problems showing ??? for ❤️ 💬 📤  
**Fix**: Created new `community_logic.js` with proper UTF-8 encoding

### 3. Share Button Not Functional
**Issue**: Share button was a placeholder  
**Fix**: Implemented `navigator.share()` with clipboard fallback

## 💾 Data Storage

All data is stored locally in the browser's localStorage:

```javascript
// User Data
localStorage.getItem('ramadanUser')        // Username
localStorage.getItem('ramadanUserAvatar')  // Base64 image

// Community Data
localStorage.getItem('community_posts')    // All posts
localStorage.getItem('community_stories')  // Stories (24h)
localStorage.getItem('pc_visits')          // Visit counter
localStorage.getItem('daily_verse_cache')  // Today's verse
```

## 🔍 Testing Checklist

- ✅ Profile picture displays after login
- ✅ Emojis (❤️ 💬 📤) render correctly
- ✅ Share button works (copies text or opens native share)
- ✅ Delete button appears only for post owners
- ✅ Text can be added with images/videos
- ✅ Stories appear and can be viewed full-screen
- ✅ Stories auto-delete after 24 hours
- ✅ Daily verse updates and displays with Surah info

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers

## 🎨 Customization

Colors are defined in CSS variables:
```css
:root {
  --primary: #1a472a;      /* Islamic Green */
  --secondary: #d4af37;    /* Gold */
  --accent: #8b4513;       /* Brown */
  --light: #f8f5e6;        /* Cream */
}
```

## 📞 Support

For any issues or questions, refer to:
- `دليل_الاستخدام.md` - Full user guide in Arabic
- `ملخص_التحديثات.md` - Detailed changelog
- `دليل_الاختبار.txt` - Quick test checklist

---

**Developed with love ❤️ by Jamal Tarek**  
*Ramadan Kareem 🌙*
