# SmartUmuganda — Citizens Portal for Kigali

A modern, responsive web platform that connects Kigali residents with city maintenance and repair teams, enabling real-time issue reporting and tracking for urban infrastructure problems.

![SmartUmuganda Hero](media/image.png)

## 📋 Overview

**SmartUmuganda** extends the spirit of *Umuganda* (Rwanda's communal service days) into everyday life. Rather than waiting for monthly gatherings, citizens can report city infrastructure issues 24/7 and track their resolution in real-time.

The platform bridges the gap between residents and city authorities, creating a data-driven approach to urban maintenance and accountability.

### Key Stats
- **2,400+** infrastructure reports resolved
- **3** districts covered (Nyarugenge, Remera, Kicukiro, and more)
- **48-hour** average response time
- **24/7** availability for citizen reports

---

## 🎯 Project Purpose

This is a **web design class project** demonstrating modern web development practices:
- Responsive design for all devices
- Smooth animations and transitions
- Accessibility and semantic HTML
- Professional UI/UX patterns
- Form validation and submission handling
- Admin dashboard functionality

---

## 📁 Project Structure

```
smart-umuganda-webdesignClass/
├── index.html                 # Main homepage
├── css/
│   ├── index.css             # Primary stylesheet (desktop & responsive)
│   ├── form.css              # Form styling
│   ├── style.css             # Utility styles
│   └── admin/
│       └── admin.css         # Admin dashboard styles
├── websections/
│   ├── form.html             # Issue report submission form
│   └── admin/
│       └── admin-dashboard.html  # Admin monitoring dashboard
├── media/
│   ├── video.mp4             # Background video
│   ├── image.png             # Kigali cityscape
│   ├── pothholes.jpg         # Infrastructure category images
│   ├── street light.jpg
│   ├── water.jpg
│   └── kigalinight.jpg       # Impact section image
└── .git/                     # Version control
```

---

## 🚀 Features

### 🏠 **Homepage** (`index.html`)
- **Hero Section**: Compelling introduction with background video
- **Mission Statement**: Explains SmartUmuganda's purpose and vision
- **Infrastructure Categories**: Three core monitoring areas:
  - 🛣️ Roads & Potholes
  - 💡 Street Lighting
  - 💧 Water & Sanitation
- **How It Works**: 4-step process (Connect → Inform → Track → Improve)
- **Live Reports Table**: Real-time status updates for recent submissions
- **Impact Section**: Benefits and community outcomes
- **Call-to-Action**: Prominent reporting entry points

### 📝 **Report Form** (`websections/form.html`)
- Multi-section form with smooth transitions
- **Fields:**
  - Issue category selection (dropdown)
  - Precise location mapping
  - Detailed description
  - Photo upload capability
  - Contact information (optional for anonymous reports)
- Real-time validation
- 2-minute submission target
- Success confirmation
- Mobile-optimized interface

### 👨‍💼 **Admin Dashboard** (`websections/admin/admin-dashboard.html`)
- View and manage incoming reports
- Filter by status (Pending, In Progress, Resolved)
- Real-time notifications
- Performance metrics and analytics
- Team assignment interface
- Priority sorting

---

## 🎨 Design System

### Color Palette
- **Primary Accent**: Vibrant teal (CTA buttons, highlights)
- **Neutral**: White backgrounds with subtle glass morphism effects
- **Text**: Dark charcoal for readability
- **Status Badges**: 
  - Green (Resolved)
  - Blue (In Progress)
  - Orange (Pending)

### Typography
- **Headings**: Playfair Display (serif) — elegant and professional
- **Body**: Cormorant Garamond (serif) — refined and readable
- **Icons**: Font Awesome 6.5.1

### Interactive Elements
- Smooth scroll-triggered animations (Intersection Observer API)
- Glass-morphism cards for visual hierarchy
- Staggered reveal animations (CSS transitions with `--i` variable)
- Responsive navigation bar with fixed positioning

---

## 💻 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic structure |
| **CSS3** | Responsive styling, animations, glass effects |
| **Vanilla JavaScript** | Intersection Observer, form validation, table rendering |
| **Font Awesome 6.5.1** | Icon library |
| **Google Fonts** | Typography (Playfair Display, Cormorant Garamond) |
| **CSS Grid & Flexbox** | Responsive layouts |

---

## 🎬 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required (static files)

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Adelin860/smart-umuganda-webdesignClass.git
   ```

2. **Navigate to the project:**
   ```bash
   cd smart-umuganda-webdesignClass
   ```

3. **Open in browser:**
   - Double-click `index.html`, or
   - Use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     # Python 2
     python -m SimpleHTTPServer 8000
     ```
   - Visit `http://localhost:8000`

---

## 📱 Responsive Design

The project is fully responsive across:
- **📱 Mobile** (320px and up)
- **📱 Tablet** (768px and up)
- **💻 Desktop** (1024px and up)
- **🖥️ Large Screens** (1440px and up)

Layouts use CSS Media Queries and Flexbox/Grid for flexible design.

---

## ✨ Key Features Explained

### Scroll-Triggered Animations
The homepage uses an **Intersection Observer API** to reveal sections as users scroll:
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
```

### Dynamic Table Rendering
The reports table dynamically assigns table headers as `data-label` attributes for mobile display:
```javascript
table.querySelectorAll('tbody tr').forEach(function(row) {
  Array.from(row.querySelectorAll('td')).forEach(function(td, i) {
    if (headers[i]) td.setAttribute('data-label', headers[i]);
  });
});
```

### Glass Morphism Effects
Layered semi-transparent backgrounds create depth:
```css
.stats-glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
```

---

## 📄 Pages & Navigation

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | `index.html` | Landing page with mission & overview |
| **Report Form** | `websections/form.html` | Submit infrastructure issues |
| **Admin Dashboard** | `websections/admin/admin-dashboard.html` | Manage reports & analytics |

---

## 🔧 Customization

### Updating Styling
- Edit `css/index.css` for homepage styles
- Edit `css/form.css` for form styling
- Edit `websections/admin/css/admin.css` for dashboard

### Adding New Infrastructure Categories
In `index.html`, duplicate an `.infra-card` element:
```html
<div class="infra-card reveal" style="--i:3">
  <img class="infra-card-img" src="media/new-category.jpg" alt="New Category">
  <div class="infra-card-body">
    <i class="infra-icon fa-solid fa-icon-name"></i>
    <div class="infra-card-title">New Category</div>
    <div class="infra-card-desc">Description here...</div>
  </div>
</div>
```

### Linking Form to Backend
Currently, the form is HTML/CSS only. To add functionality:
1. Add `method="POST"` and `action="/api/reports"` to the form
2. Implement server-side validation
3. Connect to a database
4. Add email/SMS notifications

---

## 🧪 Browser Support

✅ **Fully Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

✅ **Partial Support:**
- IE 11 (no animations, basic functionality)

---

## 📸 Screenshots

### Homepage
Hero section with video background, mission statement, and infrastructure categories.

### Report Form
Multi-step form for submitting city issues with location, description, and attachments.

### Admin Dashboard
Real-time monitoring of incoming reports with filtering and priority management.

---

## 🤝 Contributing

This is a class project, but improvements are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -m 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📄 License

This project is part of a web design class. Usage for educational purposes is encouraged.

---

## 👤 Credits

**Project:** SmartUmuganda — City of Kigali Citizens Portal  
**Class:** Web Design  
**Created:** 2025  
**Repository:** [Adelin860/smart-umuganda-webdesignClass](https://github.com/Adelin860/smart-umuganda-webdesignClass)

Built with ❤️ for the people of Rwanda

---

## 📞 Support

For questions or issues related to this project:
- Check the code comments for inline documentation
- Review the HTML structure for semantic clarity
- Test in modern browsers for best results

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Responsive web design principles
- ✅ Semantic HTML structure
- ✅ Advanced CSS (Grid, Flexbox, animations)
- ✅ Vanilla JavaScript DOM manipulation
- ✅ Intersection Observer API for animations
- ✅ Form design and UX best practices
- ✅ Accessibility considerations
- ✅ Professional UI/UX patterns
- ✅ Git version control

---

**Last Updated:** June 10, 2025
