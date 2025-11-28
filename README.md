# Student Success Platform: Early Alert and Support System

A comprehensive portfolio website showcasing the Student Retention Analytics project for Horizon State University.

## 🌐 Live Site

This site is hosted on GitHub Pages. Visit: `https://[your-username].github.io/GoogleSite/`

## 📋 Project Overview

The Student Success Platform addresses the critical challenge of fragmented data systems at Horizon State University. Our solution provides a unified, web-based platform that consolidates all student data into a single comprehensive system, enabling proactive student support through predictive analytics.

## 🚀 Quick Start

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/Raghunath-Kunigiri/Student-Retention.git
cd GoogleSite
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

3. Visit `http://localhost:8000` in your browser

## 📁 Project Structure

```
GoogleSite/
│
├── index.html              # Homepage
├── problem.html            # Problem Context page
├── solution.html           # Proposed Solution page
├── architecture.html       # Architecture & Data Design page
├── dashboard.html          # Dashboard & Data Analysis page
├── research.html           # Research & Insights page
├── charter.html            # Project Charter page
├── ethics.html             # Ethical Considerations page
├── lessons.html            # Lessons Learned page
│
├── styles.css              # Main stylesheet (dark theme)
├── script.js               # JavaScript for navigation
│
├── assets/                 # Images, diagrams, etc.
│   ├── images/
│   └── diagrams/
│
└── README.md               # This file
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0A0E27` (Dark Blue)
- **Secondary Background**: `#1E293B` (Lighter Dark Blue)
- **Primary Purple**: `#6C5CE7`
- **Light Purple**: `#8B5CF6`
- **Border Purple**: `#A78BFA`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 700-800 weight
- **Body**: 400-500 weight

## 📄 Pages

### Completed Pages
- ✅ Homepage (`index.html`)
- ⏳ Problem Context
- ⏳ Proposed Solution
- ⏳ Architecture & Data Design
- ⏳ Dashboard & Data Analysis
- ⏳ Research & Insights
- ⏳ Project Charter
- ⏳ Ethical Considerations
- ⏳ Lessons Learned

## 👥 Team Members

To update team member information, edit the team section in `index.html`:

```html
<div class="team-member">
    <div class="team-avatar">
        <div class="avatar-initials">RK</div>
    </div>
    <h3 class="team-name">Raghunath Kunigiri</h3>
    <p class="team-role">Project Lead & Backend Developer</p>
    <p class="team-description">API design, database architecture</p>
</div>
```

**Current Team:**
- Siddartha Basam - Project Team Member
- Abhinay Yadav Gundamani - Project Team Member
- Devi Srikanth Jaina - Project Team Member
- Yamini Devi Kadiyam - Project Team Member
- Gowtham Kalamandalapadu - Project Team Member

## 🚀 Deploying to GitHub Pages

### Option 1: Automatic Deployment

1. Push your code to GitHub repository
2. Go to repository Settings → Pages
3. Under "Source", select the branch containing your site (usually `main` or `master`)
4. Select the folder (usually `/root` or `/docs` if using docs folder)
5. Click Save
6. Your site will be available at: `https://[username].github.io/[repository-name]/`

### Option 2: Using GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

## 📝 Customization Guide

### Updating Content

1. **Team Members**: Edit the team section in `index.html`
2. **Colors**: Modify CSS variables in `styles.css` (`:root` section)
3. **Navigation**: Update links in `index.html` and all page files
4. **Repository Link**: Update footer link in `index.html`

### Adding New Pages

1. Create new HTML file (e.g., `newpage.html`)
2. Copy structure from `index.html`
3. Update the `<title>` and main content
4. Add link to navigation menu

### Adding Images

1. Create `assets/images/` folder
2. Place images in the folder
3. Reference them: `<img src="assets/images/your-image.jpg" alt="Description">`

## 🔧 Technical Details

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with CSS Variables
- **JavaScript**: Vanilla JS (no dependencies)
- **Responsive**: Mobile-first design
- **Accessibility**: Semantic HTML, ARIA labels where needed

## 📚 Resources

- [Project Charter Document](./Project%20Charter_Student%20Retention.pdf) (if available)
- [Website Structure Guide](./website_structure.md)
- [Architecture Diagrams](./architecture_diagrams.md)
- [Dashboard Insights Guide](./dashboard_insights_guide.md)
- [Presentation Script](./presentation_script.md)

## 📄 License

This project is created for academic purposes as part of the Student Retention Analytics capstone project.

## 👥 Team

**Project Team Members:**
- Siddartha Basam
- Abhinay Yadav Gundamani
- Devi Srikanth Jaina
- Yamini Devi Kadiyam
- Gowtham Kalamandalapadu

## 🙏 Acknowledgments

- Horizon State University for the project opportunity
- Advisors and stakeholders for their feedback
- Open-source community for tools and resources

---

**Note**: Remember to update team member information, add actual images/diagrams, and complete all page sections before final deployment.

