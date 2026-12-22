# Sky Adventures Website - Quick Reference Guide

## 🎯 Key Features

### Auto-Scrolling Carousel
- **Location:** Hero section at top of page
- **Auto-rotation:** Every 5 seconds
- **Slides:** 4 beautiful adventure images
- **Navigation:** Arrows (prev/next) + dot indicators
- **Transition:** Smooth 0.8-second fade-in

### No Pricing Display
- **Activity Cards:** Prices removed but descriptions intact
- **Combo Packages:** Package features shown without prices
- **Benefits:** Flexible pricing, professional appearance

### Modern Design
- **Colors:** Deep green (#0f2f1e), orange (#d35400), cream (#f9f7f3)
- **Layout:** Based on Eagles Dare Ooty reference
- **Typography:** Playfair Display + Poppins fonts
- **Responsiveness:** Mobile, tablet, and desktop optimized

---

## 📝 How to Customize

### Change Carousel Images
**File:** `index.html` (Lines 90-130)

```html
<img src="YOUR_IMAGE_URL" alt="Description" />
```

Replace Unsplash URLs with your own images.

### Change Slide Content
**File:** `index.html` (Lines 97-102 for each slide)

```html
<span class="kicker">Your Activity</span>
<h1><em>Your Headline</em></h1>
<p>Your description</p>
```

### Adjust Auto-Scroll Speed
**File:** `script.js` (Line 40)

```javascript
autoScrollInterval = setInterval(nextSlide, 5000); // 5000ms = 5 seconds
// Change to: autoScrollInterval = setInterval(nextSlide, 3000); // for 3 seconds
```

### Modify Colors
**File:** `style.css` (Lines 2-14)

```css
:root {
  --secondary-color: #0f2f1e;  /* Change this for main color */
  --orange: #d35400;            /* Change this for accent color */
  --cream: #f9f7f3;             /* Change this for background */
}
```

### Add More Slides
1. **In HTML:** Add new `<article class="slide">` element
2. **In JavaScript:** No changes needed - script auto-detects slides

---

## 🔧 Maintenance Tasks

### Monthly
- [ ] Check carousel images load correctly
- [ ] Verify all links working (WhatsApp, contact)
- [ ] Test on mobile devices

### Quarterly
- [ ] Review and update activity descriptions
- [ ] Update testimonials section
- [ ] Check social media links

### As Needed
- [ ] Update package features
- [ ] Add new activities
- [ ] Modify contact information
- [ ] Update statistics (10+ activities, 5K+ customers)

---

## 📱 Testing Checklist

### Desktop (1200px+)
- [ ] Carousel displays full-width
- [ ] Slide transitions smooth
- [ ] Navigation arrows visible and functional
- [ ] Dot indicators update correctly
- [ ] Text readable and well-positioned

### Tablet (768px)
- [ ] Carousel scales appropriately
- [ ] Text sizes adjust
- [ ] Touch controls responsive
- [ ] Dots visible at bottom

### Mobile (480px)
- [ ] Carousel full-width
- [ ] Arrows smaller but functional
- [ ] Text readable
- [ ] No horizontal scroll
- [ ] Touch-friendly interaction

---

## 🐛 Troubleshooting

### Carousel Not Auto-Scrolling
**Check:** Browser console for JavaScript errors
**Solution:** Verify `script.js` is linked in HTML `<head>`

### Images Not Loading
**Check:** Image URLs are correct and accessible
**Solution:** Use HTTPS URLs; check Unsplash quota

### Pricing Appearing
**Check:** Old browser cache
**Solution:** Clear browser cache (Ctrl+Shift+Delete)

### Mobile Layout Broken
**Check:** Viewport meta tag present in HTML
**Solution:** Ensure `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`

---

## 📊 Analytics to Track

**Recommended Metrics:**
- Carousel engagement (slide views)
- Average time on page
- Click-through rate to activities
- WhatsApp contact inquiries
- Mobile vs. desktop traffic

**Tracking Code:** Add Google Analytics or Hotjar for insights

---

## 🚀 Performance Tips

1. **Image Optimization:** Compress images before uploading
2. **Lazy Loading:** Add for below-fold images
3. **Cache:** Enable browser caching
4. **CDN:** Use Unsplash (already optimized)
5. **Minification:** Minify CSS and JS for production

---

## 📞 Contact Information

**WhatsApp:** https://wa.me/919949633613
**Location:** Katika Waterfalls Junction, Mountain Valley
**Website:** [Your domain here]

---

## 🔐 Security Notes

- No pricing stored (flexible for seasonal changes)
- Contact info in HTML (no sensitive data)
- No database needed
- Static site = minimal security concerns

---

## 📚 File Structure

```
sky-adventure-zipline/
├── index.html              # Main HTML
├── style.css              # All styling
├── script.js              # JavaScript functionality
├── assets/
│   └── sky-adventures-logo.png
├── REDESIGN_REPORT.md     # Detailed report
└── QUICK_REFERENCE.md     # This file
```

---

## ✅ Deployment Checklist

- [ ] All files in correct location
- [ ] Links updated (WhatsApp number, contact email)
- [ ] Images optimized
- [ ] Tested on all devices
- [ ] Google Analytics added (optional)
- [ ] Social media links verified
- [ ] Email/contact form working

---

## 🎓 Learning Resources

**Carousel Implementation:**
- Vanilla JS (no jQuery required)
- CSS Grid and Flexbox
- CSS Animations and Transitions

**Responsive Design:**
- Mobile-first approach
- Media queries for breakpoints
- Touch-friendly interactions

---

**Last Updated:** December 15, 2024
**Version:** 2.0
**Maintenance Guide:** ✓ Complete
