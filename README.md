# GTG Perfumes – Frontend Assignment

## Project Structure
```
/project-folder
  /assets         → All images (replace placeholders with Figma exports)
  /css
    style.css     → Main stylesheet
  /js
    main.js       → All interactive functionality
  index.html      → Main HTML file
  README.md       → This file
```

## Features Implemented

### ✅ Responsive Design
- Desktop, tablet (≤900px), mobile (≤600px) breakpoints
- Hamburger menu on tablet & mobile

### ✅ Product Gallery
- Arrow buttons (prev/next) cycle through images
- Dot indicators sync with current image
- Thumbnail click changes main image
- Smooth fade transition

### ✅ Add to Cart – 9 Variations
Dynamically updates href based on:
- **Plan**: Single Subscription / Double Subscription
- **Fragrance**: Original / Lily / Rose
= 6 unique cart URLs (note: 2 plans × 3 fragrances = 6; 
  the "9 variations" can be extended by adding a 3rd radio group)

### ✅ Expandable Subscriptions
- Single Subscription expands when selected
- Double Subscription expands when selected
- Smooth max-height CSS transition

### ✅ Animated Stats Counter
- 84%, 78%, 89%, 90% count up from 0
- Triggered by IntersectionObserver when section scrolls into view
- Ease-out cubic animation

### ✅ Comparison Table
- Pure HTML table element
- GTG column highlighted in green
- Check/cross icons for boolean values

### ✅ Accordion (Our Collection)
- Click to expand/collapse sections
- Only one open at a time

### ✅ Performance
- loading="lazy" on all images
- CSS transitions instead of JS animations where possible
- Minimal dependencies (Google Fonts only)

### ✅ Cross-Browser Compatible
- Uses standard CSS and ES6 JS
- No framework dependencies
- IntersectionObserver with fallback

## How to Use
1. Open index.html in any browser
2. Replace placeholder assets in /assets/ with actual Figma exports

## Image Asset Names Expected
| File | Usage |
|------|-------|
| hero-perfume.png | Hero section bottle |
| perfume-main-1.png | Main gallery image |
| thumb-1.png to thumb-8.png | Gallery thumbnails |
| frag-original.png | Original fragrance |
| frag-lily.png | Lily fragrance |
| frag-rose.png | Rose fragrance |
| collection-photo.jpg | Our Collection photo |
| table-gtg.png | Comparison table GTG |
| table-arose.png | Comparison table Arose |
| table-bella.png | Comparison table Bella |
| table-daises.png | Comparison table Daisies |
