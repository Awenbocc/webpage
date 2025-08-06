# Personal Homepage

A clean, modern personal homepage with editable markdown content sections.

## Features

- 🌙 Dark/Light theme toggle
- 📱 Responsive design
- 📝 Editable markdown content
- 🎨 Clean, academic-style layout
- ⚡ Fast and lightweight

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # CSS styles with dark/light theme support
├── script.js           # JavaScript for navigation and markdown loading
├── profile.jpg         # Your profile image (add your own)
├── home.md            # Home page content (editable)
├── about.md           # About Me page content (editable)
├── news.md            # News page content (editable)
├── publications.md    # Publications page content (editable)
└── honors.md          # Honors and Awards page content (editable)
```

## How to Use

1. **Add your profile image**: Replace `profile.jpg` with your own profile photo
2. **Edit content**: Modify the `.md` files to update your information:
   - `home.md` - Main introduction and current status
   - `about.md` - Detailed background, education, skills
   - `news.md` - Recent updates and announcements
   - `publications.md` - Research papers and publications
   - `honors.md` - Awards, honors, and recognition

3. **Customize links**: Update the contact links in `index.html`:
   - Google Scholar profile
   - GitHub profile
   - Other social/academic profiles

4. **Run locally**: 
   - Option 1: Use Python's built-in server:
     ```bash
     python -m http.server 8000
     ```
   - Option 2: Use Node.js http-server:
     ```bash
     npx http-server
     ```
   - Then open `http://localhost:8000` in your browser

5. **Deploy**: Upload all files to your web hosting service or GitHub Pages

## Customization

- **Colors**: Edit CSS custom properties in `:root` and `[data-theme="dark"]` in `styles.css`
- **Fonts**: Change the font-family in `styles.css`
- **Layout**: Modify the grid layout in `.container` class
- **Add sections**: Create new `.md` files and update the `sectionMap` in `script.js`

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript
- Marked.js for markdown parsing