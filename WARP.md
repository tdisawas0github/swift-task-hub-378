# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a vanilla JavaScript todo list application built without frameworks. The app uses a single-class architecture with localStorage persistence, emphasizing simplicity and modern web standards. It demonstrates a glass-morphism UI design with responsive behavior.

## Essential Commands

### Development Server
```powershell
# Primary development server
npm start
# or
npm run dev
```
Starts live-server on `http://127.0.0.1:8080`. Auto-reloads on file changes. No build step required.

### Preview Server
```powershell
npm run preview
```
Starts live-server on port 4173 for testing production-like environment.

### Direct Browser Access
```powershell
# Open index.html directly in browser - works without server
start index.html
```

### Install Dependencies
```powershell
npm install
```
Only installs `live-server` for development. No production dependencies.

## Architecture Overview

### Single-Class Design
The entire application is contained in the `TodoApp` class in `js/app.js`. This class handles:

- **State Management**: Maintains todos array and current filter state
- **Event Delegation**: Binds all UI events in `bindEvents()`
- **Rendering**: Complete re-render approach via `render()` method
- **Persistence**: Automatic localStorage sync after every state change

### Data Flow
```
User Action → Event Handler → State Mutation → saveTodos() → render() → DOM Update
```

### Todo Data Structure
```javascript path=C:\Users\theet\todolist-app\js\app.js start=42
const todo = {
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: new Date()
};
```

## Key Development Patterns

### State Management
- **Immutable Filters**: `this.currentFilter` tracks active filter ('all', 'active', 'completed')
- **Mutable Todos**: Direct mutation of `this.todos` array followed by persistence
- **Auto-persistence**: Every state change triggers `saveTodos()` and `render()`

### DOM Manipulation
- **Full Re-render**: Complete innerHTML replacement on every update
- **Global App Reference**: `window.app` provides access for inline onclick handlers
- **HTML Escaping**: `escapeHtml()` method prevents XSS in user input

### Event Handling Pattern
```javascript path=C:\Users\theet\todolist-app\js\app.js start=114
li.innerHTML = `
    <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" onclick="app.toggleTodo(${todo.id})">
        ${todo.completed ? '✓' : ''}
    </div>
    <span class="todo-text">${this.escapeHtml(todo.text)}</span>
    <button class="todo-delete" onclick="app.deleteTodo(${todo.id})">×</button>
`;
```

### localStorage Schema
- **Key**: `'todoapp-todos'`
- **Format**: JSON stringified array of todo objects
- **Error Handling**: Try-catch blocks with fallback to empty array
- **Demo Data**: Auto-populates with 3 sample todos on first load

## CSS Architecture

### Design System
- **Glass Morphism**: Semi-transparent container with backdrop blur
- **Gradient Theme**: Purple gradient (`#667eea` to `#764ba2`) throughout
- **System Fonts**: Uses native font stack for optimal performance

### Responsive Breakpoints
```css path=C:\Users\theet\todolist-app\css\styles.css start=219
@media (max-width: 768px) {
    .todo-input-container {
        flex-direction: column;
    }
    .todo-stats {
        flex-direction: column;
        gap: 1rem;
    }
}
```

### Animation Patterns
- **Hover Effects**: Transform and shadow transitions
- **Button Interactions**: `translateY(-2px)` for lift effect
- **Todo Items**: `translateX(5px)` slide on hover

## Development Notes

### File Structure
```
todolist-app/
├── index.html          # Single page application entry point
├── css/styles.css      # All styles in one file
├── js/app.js          # Complete application logic
└── package.json       # Only dev dependency: live-server
```

### No Build Process
- Direct browser compatibility - no transpilation needed
- ES6+ features used: classes, arrow functions, template literals
- No module system - single global class

### Testing Strategy
Currently no automated tests. Comprehensive manual testing approach:

#### Core Functionality
1. Test CRUD operations (add, toggle, delete)
2. Verify filtering (all, active, completed)
3. Test persistence (refresh page, check localStorage)
4. Validate responsive behavior on mobile

#### Edge Cases & Error Handling
5. **Empty Input**: Try adding empty/whitespace-only todos
6. **Long Text**: Add todos with 500+ character strings
7. **Special Characters**: Test with HTML, emojis, unicode: `<script>alert('xss')</script>` 🎯
8. **Storage Limits**: Fill localStorage to quota and test graceful handling
9. **Corrupted Data**: Manually corrupt localStorage JSON and test recovery
10. **Private Browsing**: Test localStorage availability in incognito mode
11. **Large Datasets**: Test performance with 100+ todos
12. **Rapid Operations**: Quickly add/delete/toggle multiple items

#### Cross-Browser Testing
13. **Keyboard Navigation**: Tab through interface, Enter to add todos
14. **Mobile Touch**: Test tap targets, scroll behavior, soft keyboard
15. **Browser Refresh**: Test state preservation across page reloads
16. **Multiple Tabs**: Verify localStorage sync between browser tabs

### Common Development Tasks

#### Adding New Features
1. Add state properties to `TodoApp` constructor
2. Create methods for business logic
3. Update `render()` method for UI changes
4. Add event bindings in `bindEvents()`
5. Test localStorage compatibility

#### Debugging LocalStorage
```javascript
// View current todos in browser console
JSON.parse(localStorage.getItem('todoapp-todos'))

// Clear all data for fresh start
localStorage.removeItem('todoapp-todos')

// Check storage quota (Chrome DevTools -> Application -> Storage)
navigator.storage.estimate().then(estimate => {
    console.log('Storage used:', estimate.usage, 'of', estimate.quota);
});

// Handle corrupted localStorage data
try {
    const todos = JSON.parse(localStorage.getItem('todoapp-todos'));
    console.log('Valid data:', todos);
} catch (e) {
    console.warn('Corrupted localStorage - clearing:', e);
    localStorage.removeItem('todoapp-todos');
    location.reload();
}
```

#### Performance Debugging
```javascript
// Monitor DOM re-render performance
console.time('render');
app.render();
console.timeEnd('render');

// Test with large dataset
const largeTodos = Array.from({length: 1000}, (_, i) => ({
    id: Date.now() + i,
    text: `Test todo ${i + 1}`,
    completed: Math.random() > 0.5,
    createdAt: new Date()
}));
app.todos = largeTodos;
app.saveTodos();
app.render();
```

#### Styling Changes
- All styles in single `css/styles.css` file
- CSS custom properties could be added for theming
- BEM methodology not used - simple class names

## Known Issues & Limitations

### Performance Considerations
- **Full Re-render**: Every state change triggers complete DOM rebuild
- **Large Lists**: Performance degrades with 500+ todos due to innerHTML replacement
- **Memory Usage**: Todo objects accumulate in memory (no cleanup on delete)

### Storage Limitations
- **localStorage Only**: No server backup or sync across devices
- **Storage Quota**: ~5-10MB limit per origin (varies by browser)
- **Private Mode**: May not persist in incognito/private browsing
- **Data Loss**: Clearing browser data removes all todos

### Browser Compatibility
- Modern browsers only (ES6+ required)
- localStorage required for persistence
- No polyfills included
- Works offline after initial load

## Deployment

### Platform Support
This app is deployment-ready for all major static hosting platforms:
- **Netlify**: Auto-configured via `netlify.toml`
- **Vercel**: Auto-configured via `vercel.json`
- **GitHub Pages**: Works out of the box
- **Any static host**: Just upload files

### Configuration Files

#### netlify.toml
Provides:
- Security headers (XSS protection, content type sniffing prevention)
- Asset caching (CSS/JS cached for 1 year)
- Error page fallback to index.html
- Build configuration (no build step required)

#### vercel.json
Provides:
- Static build configuration
- Route-based caching and security headers
- SPA-style routing (all routes → index.html)
- Asset optimization

### Deployment Commands

```powershell
# Netlify CLI deployment
npm install -g netlify-cli
netlify deploy --prod --dir=.

# Vercel CLI deployment  
npm install -g vercel
vercel --prod

# Build command (no-op for static site)
npm run build
```

### Environment Variables
None required - pure client-side application.

### Post-Deployment Testing
1. Verify todos persist across page refreshes
2. Test responsive design on mobile
3. Confirm all filter states work
4. Check localStorage functionality
5. Validate HTTPS redirects work

### Performance Considerations
- Entire app loads in single request
- No runtime dependencies or API calls
- localStorage provides instant data access
- CSS/JS assets are cacheable with long TTL
