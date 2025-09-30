# Interactive Code Editor

A modern, interactive code playground built with React.js that allows users to practice JavaScript, React.js, and React Native code with real-time feedback and beautiful animations.

## Features

### 🎯 Core Functionality
- **Two-pane layout**: Code editor on the left, live output on the right
- **Multi-language support**: JavaScript, React.js, and React Native
- **Real-time execution**: Run code and see results instantly
- **Interactive UI**: Modern, responsive design with smooth animations

### 🚀 Language Support
- **JavaScript**: Full JavaScript execution with console output
- **React.js**: React component rendering with live preview
- **React Native**: Device mockup with orientation toggle

### ✨ User Experience
- **Beautiful animations**: Smooth transitions and micro-interactions
- **Completion feedback**: Success messages with particle effects
- **Responsive design**: Works on desktop and mobile devices
- **Keyboard shortcuts**: Ctrl+Enter to run code
- **Syntax highlighting**: Powered by Monaco Editor

### 🎨 Visual Features
- **Glassmorphism design**: Modern glass-like UI elements
- **Gradient backgrounds**: Beautiful color schemes
- **Device mockup**: Realistic React Native device preview
- **Loading states**: Animated loading indicators
- **Error handling**: Clear error messages and feedback

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the files locally, navigate to the project directory
   cd interactive-code-editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to see the application.

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Usage

### Basic Usage

1. **Select a language**: Choose from JavaScript, React.js, or React Native using the language selector
2. **Write code**: Use the Monaco editor on the left pane
3. **Run code**: Click the "Run Code" button or press Ctrl+Enter
4. **View output**: See results in the right pane

### Language-Specific Features

#### JavaScript
- Write any JavaScript code
- Use `console.log()` to see output
- Full ES6+ support

#### React.js
- Write React components
- Use hooks and modern React patterns
- See live preview of your components

#### React Native
- Write React Native components
- Toggle between portrait and landscape orientation
- See your app in a realistic device mockup

### Keyboard Shortcuts

- **Ctrl+Enter**: Run the current code
- **Ctrl+/**: Toggle line comment
- **Ctrl+Shift+K**: Delete line
- **Ctrl+D**: Select next occurrence

## Project Structure

```
src/
├── components/
│   ├── CodeEditor.tsx          # Main code editor component
│   ├── CodeEditor.css
│   ├── OutputPane.tsx          # Output display component
│   ├── OutputPane.css
│   ├── LanguageSelector.tsx    # Language selection
│   ├── LanguageSelector.css
│   ├── ReactNativeDevice.tsx   # Device mockup
│   ├── ReactNativeDevice.css
│   ├── CompletionFeedback.tsx  # Success animations
│   └── CompletionFeedback.css
├── App.tsx                     # Main application component
├── App.css                     # Main application styles
├── index.tsx                   # Application entry point
└── index.css                   # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Monaco Editor**: VS Code editor in the browser
- **Framer Motion**: Smooth animations and transitions
- **CSS3**: Modern styling with glassmorphism effects

## Customization

### Adding New Languages

1. Update the `Language` type in `App.tsx`
2. Add language options to `LanguageSelector.tsx`
3. Implement execution logic in `App.tsx`
4. Add language-specific preview components

### Styling

The application uses CSS modules and custom properties. Key styling files:
- `src/index.css`: Global styles and fonts
- `src/App.css`: Main layout styles
- Component-specific CSS files for individual styling

### Animation Customization

Animations are powered by Framer Motion. Key animation files:
- `CompletionFeedback.tsx`: Success animations
- `CodeEditor.tsx`: Editor interactions
- `OutputPane.tsx`: Tab transitions

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Lazy loading of Monaco Editor
- Optimized animations with Framer Motion
- Responsive design for all screen sizes
- Efficient re-rendering with React hooks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check the browser console for errors
2. Ensure all dependencies are installed
3. Try clearing browser cache
4. Check Node.js version compatibility

---

**Happy Coding! 🚀**

Built with ❤️ using React.js
