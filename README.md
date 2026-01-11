# AI Note Summarizer v2

A modern React application that transforms your study notes into intelligent summaries using Claude AI. Features multiple summary modes, dark/light theme, and persistent storage.

## Features

✨ **6 Summary Modes**
- **Brief**: Quick 2-3 sentence overview
- **Detailed**: Comprehensive summary with all key points
- **Key Points**: Bullet-point format highlights
- **Flashcards**: Q&A pairs for studying
- **Study Guide**: Structured guide with sections and review questions
- **Explain**: Simplified explanation using analogies

🎨 **Modern UI/UX**
- Dark and light themes with smooth transitions
- Polished animations and hover effects
- Responsive design for all devices
- Real-time character counting
- Loading states with visual feedback

💾 **Smart Features**
- Save and manage summaries locally
- Download summaries as text files
- View analytics and usage statistics
- Search through saved summaries

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Anthropic API Key (Optional)

To use the real Claude AI API:

1. Visit [Anthropic Console](https://console.anthropic.com/account/keys)
2. Create a new API key
3. Create a `.env.local` file in the project root:

```
REACT_APP_ANTHROPIC_API_KEY=your_api_key_here
```

4. Restart the development server

**Note**: Without an API key, the app uses demo mode with sample summaries.

### 3. Start Development Server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm run eject`
**Note: this is a one-way operation.**
Ejects the app to customize webpack configuration.

## Project Structure

```
src/
├── components/        # React components
│   ├── Header.jsx
│   ├── ModeSelector.jsx
│   ├── NoteInput.jsx
│   ├── SummaryOutput.jsx
│   ├── SavedSummaries.jsx
│   └── Analytics.jsx
├── services/         # API and storage services
│   ├── aiService.js
│   └── storageService.js
├── styles/           # CSS stylesheets
│   ├── globals.css
│   ├── App.css
│   ├── Header.css
│   ├── ModeSelector.css
│   └── NoteInput.css
├── utils/            # Utility functions and constants
│   └── constants.js
├── App.jsx           # Main application component
└── index.js          # Entry point
```

## Environment Variables

Create a `.env.local` file with:

```
REACT_APP_ANTHROPIC_API_KEY=sk_ant_...
```

See `.env.example` for more details.

## Technologies

- **React 19** - UI library
- **Lucide React** - Icons
- **Claude AI** - Anthropic's AI model
- **CSS3** - Modern styling with animations
- **LocalStorage** - Persistent data storage

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For issues or feature requests, please create an issue in the repository.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
