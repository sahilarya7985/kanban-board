# Kanban Board Application

A professional, responsive Kanban board application built with **React**, **TypeScript**, and **HTML5 Drag & Drop API**. This project demonstrates modern web development practices with clean component architecture and efficient state management.

## 🎯 Features

### Core Functionality
- ✅ **Three Default Columns**: Todo, In Progress, Done
- ✅ **Add Cards**: Create new tasks in any column
- ✅ **Delete Cards**: Remove completed or unwanted tasks
- ✅ **Drag & Drop**: Move cards between columns seamlessly
- ✅ **Editable Titles**: Click any card to edit its title inline
- ✅ **Preserve Order**: Card order is maintained within each column
- ✅ **Live Card Count**: See task count per column

### Design & UX
- 🎨 **Modern UI**: Clean, professional design with gradient backgrounds
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- 🎯 **Intuitive Interface**: Drag-and-drop visual feedback
- ⚡ **Smooth Animations**: Enhanced user experience with CSS animations
- 🌐 **Accessible**: Keyboard navigation and ARIA labels

## 🛠️ Technologies Used

- **React 18+**: Modern UI library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Context API**: Efficient state management
- **HTML5 Drag & Drop API**: Native drag-and-drop implementation
- **CSS3**: Responsive design with Flexbox and Grid

## 📁 Project Structure

```
src/
├── components/
│   ├── KanbanBoard.tsx    # Main Kanban board component
│   ├── Column.tsx          # Column component with drop zone
│   └── Card.tsx            # Individual card component
├── context/
│   └── KanbanContext.tsx   # Context API for state management
├── types/
│   └── index.ts            # TypeScript interfaces
├── styles/
│   ├── KanbanBoard.css     # Board styling
│   ├── Column.css          # Column styling
│   └── Card.css            # Card styling
├── App.tsx                 # Main app component
├── App.css                 # App styles
├── index.css               # Global styles
└── main.tsx                # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## 📖 Usage Guide

### Adding a Card
1. Click the **"+ Add Card"** button at the bottom of any column
2. Enter the card title
3. Press **Enter** or click outside to save

### Editing a Card Title
1. Click on any card title
2. Modify the text
3. Press **Enter** to save or **Escape** to cancel

### Deleting a Card
1. Hover over a card to reveal the delete button (×)
2. Click the × button to remove the card

### Moving Cards
1. Click and drag any card
2. Drag it to another column
3. Release to drop the card
4. The card automatically updates to the new column

### Visual Feedback
- **Drag Over**: Column highlights when you hover with a card
- **Dragging**: Card becomes semi-transparent while being dragged
- **Hover**: Cards lift slightly with enhanced shadow on hover

## 🏗️ Architecture

### Component Hierarchy
```
App
└── KanbanProvider (Context)
    └── KanbanBoard
        └── Column (x3)
            └── Card (multiple)
```

### State Management
The application uses **React Context API** for centralized state management:

- **state**: Contains columns and cards data
- **addCard()**: Creates a new card in a column
- **deleteCard()**: Removes a card
- **moveCard()**: Transfers a card to another column
- **updateCardTitle()**: Edits card title

### Initial Mock Data
The board comes pre-populated with sample tasks:
- **Todo**: Design UI mockups, Setup project structure
- **In Progress**: Implement authentication
- **Done**: Deploy to production, Write unit tests

## 🎨 Styling Features

### Responsive Breakpoints
- **Desktop**: 1024px+ - Full 3-column grid
- **Tablet**: 768px-1023px - Adjusted spacing
- **Mobile**: Below 768px - Single column stack

### Custom Scrollbars
Styled scrollbars for a polished appearance on desktop browsers

### Animations
- **Card Fade-In**: Smooth entrance for new cards
- **Slide-In Effect**: Add card input appears smoothly
- **Hover Lift**: Cards subtly lift on mouse hover
- **Drag Visual**: Cards rotate slightly while dragging

## 🔧 Customization

### Change Column Names
Edit the `INITIAL_STATE` in `src/context/KanbanContext.tsx`:
```tsx
columns: [
  { id: 'todo', name: 'Your Column Name' },
  ...
]
```

### Modify Colors
Update the gradient colors in CSS files:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Columns
Insert new column objects in `INITIAL_STATE` and the component will automatically display them.

## 📦 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🌟 Key Features in Detail

### Drag & Drop Implementation
- Uses native HTML5 Drag & Drop API (no external library needed)
- `dragstart` event to capture card data
- `dragover` and `drop` events on columns to handle receiving cards
- Visual feedback during drag operations

### Inline Editing
- Click-to-edit functionality on card titles
- Enter/Escape keyboard support
- Auto-focus on edit input
- Validation for empty titles

### Context API Usage
- Single source of truth for application state
- Custom `useKanban()` hook for easy access throughout components
- Efficient re-renders through targeted context updates

## 🎯 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- The application uses local state management (Context API). For persistence, consider integrating localStorage or a backend database.
- Drag & Drop works with mouse and touch on supported devices.
- Cards are assigned unique IDs using timestamps for simplicity.

## 🚀 Future Enhancements

Potential improvements for future versions:
- Local storage persistence
- Backend API integration
- Multiple board support
- Coloring and categorization of cards
- User authentication
- Collaborative features
- Advanced filtering and search
- Card labels and due dates

## 📄 License

This project is open-source and available for educational and commercial use.

## 👨‍💻 Development Notes

### Best Practices Implemented
- TypeScript for type safety
- Component composition and reusability
- Separation of concerns (components, context, styles)
- Responsive design mobile-first approach
- Semantic HTML and accessibility
- Clean code with meaningful variable names

### Performance Considerations
- Efficient re-renders with Context API
- CSS Grid for responsive layouts
- Smooth animations without excessive reflows
- Optimized asset loading with Vite

---

**Happy Task Management!** 🎉
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
