# Unlayer email editor demo

A React demo application showcasing the Unlayer email editor with save/load functionality and preview mode.

## Features

- 📧 **Unlayer email editor integration** - Full-featured drag-and-drop email editor
- 💾 **Save/load designs** - Persist email designs in browser localStorage
- 👁️ **Preview mode** - View your email design in a modal preview
- 📄 **PDF export placeholder** - Ready to implement PDF export functionality

## Prerequisites

- Node.js (v16 or higher)
- pnpm package manager
- Unlayer project ID ([get one here](https://unlayer.com))

## Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure Unlayer project ID**

   Open the `.env` file and replace `your_project_id_here` with your actual Unlayer project ID:
   ```
   VITE_UNLAYER_PROJECT_ID=your_actual_project_id
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open the application**

   The app will be available at the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

### Save design
Click the "Save design" button to save your current email design to browser localStorage.

### Load design
Click the "Load design" button to restore a previously saved email design.

### Preview
Click the "Preview" button to view your email design in a modal overlay. Click outside the modal or the close button to exit preview mode.

### Export to PDF
Currently a placeholder - clicking this button will show an alert. Ready for future implementation.

## Tech stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Unlayer** - Email editor
- **react-email-editor** - Official Unlayer React component

## Project structure

```
src/
├── components/
│   ├── PreviewModal.tsx    # Modal component for email preview
│   └── PreviewModal.css    # Preview modal styles
├── App.tsx                 # Main application component
├── App.css                 # Application styles
└── main.tsx               # Application entry point
```

## Development

The project uses:
- **React 19** with hooks for state management
- **TypeScript** for type safety
- **CSS** for styling (no CSS framework)
- **localStorage** for persisting designs
- **ngrok** support for external access (configured in vite.config.ts)

## Future enhancements

- Implement actual PDF export using Unlayer API
- Add multiple design slots (save/load multiple designs)
- Export HTML functionality
- Deploy to production

## License

MIT
