# Pequeños Maestros — Ajedrez Didáctico 🏆♟️

An educational chess application for teaching children chess concepts, tactics, and strategy in both 2D and 3D visualizations with AI-powered assistance.

**Features:**
- 📚 Academy view with structured lessons
- 🎮 Interactive 3D and 2D chess boards
- 🤖 AI-powered chess suggestions (powered by OpenRouter)
- 🎓 Notation trainer for algebraic notation
- 🏅 Achievement system with virtue badges
- 🎨 Multiple piece sets and board themes
- ♿ Accessible UI with coordinates and hints

## Quick Start

**Prerequisites:** Node.js 16+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/fernandomoraangel/peque-os-maestros-ajedrez-didactico.git
   cd peque-os-maestros-ajedrez-didactico
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Configure OpenRouter API (FREE):
   - Get a free API key at [https://openrouter.ai/keys](https://openrouter.ai/keys)
   - Edit `.env.local` and add your key:
     ```env
     OPENROUTER_API_KEY=sk-or-v1-YOUR_KEY_HERE
     OPENROUTER_MODEL=google/gemma-4-31b-it:free
     ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server on port 5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run TypeScript type checking

## AI Integration

The "💡 Consejo de IA" button calls `/api/advice` (`api/advice.ts`), a server-side
function that proxies a free **OpenRouter** model. The key (`OPENROUTER_API_KEY`) stays
on the server and is never shipped to the browser. Default model:
`google/gemma-4-31b-it:free`, with automatic fallback to `openrouter/free`.

See [OPENROUTER_SETUP.md](OPENROUTER_SETUP.md) for local and Vercel setup.

## Play view controls

- **Fijar vista** (3D, top-right): freezes the camera so dragging no longer rotates the board; tapping pieces still works.
- **Rincón del Entrenador**: hidden by default; toggle it above the right column (it opens automatically when you ask for a hint).
- **Piezas capturadas**: show/hide the captured-pieces window.
- **Solo tablero**: hides every menu so the board fills the screen. Exit with "Mostrar menús" or `Esc`.

## Deploy

Deployed on Vercel (`vercel.json` pins npm with `--legacy-peer-deps`).
Set `OPENROUTER_API_KEY` in the Vercel project environment variables to enable the AI coach.

## Project Structure

```
src/
├── components/     # React components (3D/2D boards, views)
├── data/          # Curriculum and challenges
├── engine/        # Chess AI and rules
├── types/         # TypeScript types
├── utils/         # Utilities (OpenRouter, sound, etc)
├── three/         # Three.js 3D visualizations
├── App.tsx        # Main app component
└── main.tsx       # Entry point
```

## Technologies

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Chess:** chess.js
- **3D Graphics:** Three.js
- **AI:** OpenRouter (free open-source models)
- **Icons:** Lucide React

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
