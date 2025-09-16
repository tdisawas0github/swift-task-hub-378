# Todo List App

A beautiful, responsive todo list application built with vanilla HTML, CSS, and JavaScript. Stay organized and get things done with this clean and intuitive interface.

## ✨ Features

- **Add Tasks**: Quickly add new tasks with the input field or by pressing Enter
- **Complete Tasks**: Click the circular checkbox to mark tasks as complete
- **Delete Tasks**: Remove unwanted tasks with the delete button
- **Filter Tasks**: View all tasks, only active tasks, or only completed tasks
- **Task Counter**: See how many tasks remain to be completed
- **Clear Completed**: Remove all completed tasks with one click
- **Persistent Storage**: Your todos are saved in browser localStorage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for development server)

### Installation

1. Clone this repository or download the files:
   ```bash
   git clone <repository-url>
   cd todolist-app
   ```

2. **Option 1**: Open directly in browser
   - Simply open `index.html` in your web browser

3. **Option 2**: Use a development server (recommended)
   ```bash
   npm install
   npm start
   ```
   - This will start a live server at `http://localhost:8080`

## 🎯 Usage

1. **Adding Tasks**: Type your task in the input field and click "Add Task" or press Enter
2. **Completing Tasks**: Click the circular checkbox next to any task to mark it complete
3. **Filtering**: Use the filter buttons to view:
   - **All**: Show all tasks
   - **Active**: Show only incomplete tasks
   - **Completed**: Show only completed tasks
4. **Deleting**: Click the × button next to any task to delete it
5. **Clearing**: Use "Clear Completed" to remove all finished tasks at once

## 🏗️ Project Structure

```
todolist-app/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and responsive design
├── js/
│   └── app.js          # JavaScript functionality
├── src/                # (for future components)
├── tests/              # (for future tests)
├── package.json        # Project configuration
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox, gradients, and animations
- **JavaScript ES6+**: Classes, modules, and modern syntax
- **LocalStorage API**: For persistent data storage
- **Responsive Design**: Mobile-first approach with media queries

## 🎨 Design Features

- **Gradient Background**: Beautiful purple gradient backdrop
- **Glass Morphism**: Semi-transparent container with backdrop blur
- **Smooth Animations**: Hover effects and transitions throughout
- **Modern Typography**: Clean, readable font stack
- **Accessible Colors**: High contrast for better readability
- **Mobile Responsive**: Optimized layout for all screen sizes

## 🔧 Customization

You can easily customize the app by modifying:

- **Colors**: Change the gradient colors in `css/styles.css`
- **Fonts**: Update the font family in the body selector
- **Animations**: Adjust transition durations and effects
- **Layout**: Modify spacing, sizes, and responsive breakpoints

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

This app is ready to deploy to various platforms with zero configuration:

### Deploy to Netlify

1. **Via GitHub (Recommended)**:
   - Fork this repository
   - Connect your GitHub account to Netlify
   - Click "New site from Git" and select this repository
   - Netlify will auto-detect the settings from `netlify.toml`
   - Deploy automatically!

2. **Via Drag & Drop**:
   - Run `npm run build` (optional - creates no build artifacts)
   - Drag the entire project folder to Netlify's deploy area
   - Your site is live!

3. **Via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.
   ```

### Deploy to Vercel

1. **Via GitHub (Recommended)**:
   - Fork this repository
   - Connect your GitHub account to Vercel
   - Import the repository
   - Vercel will auto-detect the settings from `vercel.json`
   - Deploy automatically!

2. **Via Vercel CLI**:
   ```bash
   npm install -g vercel
   vercel --prod
   ```

### Deploy to GitHub Pages

1. Go to your repository settings
2. Scroll to "Pages" section
3. Select "Deploy from a branch"
4. Choose `main` branch and `/ (root)` folder
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Deploy to Any Static Host

Since this is a pure static site, you can deploy to any static hosting provider:
- Upload all files to your web hosting provider
- Ensure `index.html` is in the root directory
- No server-side configuration needed!

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by TodoMVC and modern todo applications
- Built with modern web standards and best practices
- Designed for simplicity and usability

---

**Happy organizing!** 📝✨