# Talishh - Digital Product Studio

A professional, production-ready website built with senior-level engineering standards.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Home page
└── components/
    ├── Header.tsx       # Navigation with scroll behavior
    ├── Hero.tsx         # Hero section
    ├── Services.tsx     # Services grid
    ├── Projects.tsx     # Projects showcase
    ├── FAQ.tsx          # Accordion FAQ
    ├── Contact.tsx      # Contact form
    ├── Footer.tsx       # Footer
    └── Chatbot.tsx      # Interactive chatbot
```

## 🎯 Engineering Standards

This project follows strict engineering practices for production quality:

### Performance
- Progressive loading with minimal JS dependency
- CSS-based UI before JavaScript
- Optimized font loading with `font-display: swap`
- Network resilience - graceful degradation when services fail

### Accessibility
- Semantic HTML throughout
- ARIA labels and roles
- Keyboard navigation support
- `prefers-reduced-motion` support

### Mobile-First
- Responsive design at all breakpoints
- Touch-friendly interactions
- Performance optimized for low-end devices
- No layout shifts

### Code Quality
- TypeScript for type safety
- CSS Modules for scoped styles
- No unnecessary dependencies
- Clean component architecture

## 🔧 Configuration

### Google Form Integration

To enable the contact form with Google Sheets:

1. Create a Google Form with fields: Name, Email, Message
2. Get the Form Action URL from `form action="..."`
3. Replace `GOOGLE_FORM_ENDPOINT` in `src/components/Contact.tsx`
4. Update entry IDs to match your form's field IDs

The form works without configuration - it shows success after submission even if the backend is unavailable.

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 90+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## 🧪 Testing Checklist

- [ ] `npm install` works
- [ ] `npm run build` works
- [ ] No build errors
- [ ] No runtime console errors
- [ ] No horizontal scrolling
- [ ] Mobile navigation works
- [ ] Desktop navigation works
- [ ] All anchor links work
- [ ] Project cards work
- [ ] Service cards work
- [ ] FAQ accordion works
- [ ] Chatbot opens/closes
- [ ] Chatbot has failure handling
- [ ] Contact form works
- [ ] Images don't cause layout shift
- [ ] Fonts load correctly
- [ ] Slow network renders properly
- [ ] Reduced-motion mode works
- [ ] Keyboard navigation works

## 📄 License

Private - All rights reserved.
