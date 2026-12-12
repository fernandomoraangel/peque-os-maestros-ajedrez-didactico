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
     VITE_OPENROUTER_API_KEY=sk-or-v1-YOUR_KEY_HERE
     VITE_OPENROUTER_MODEL=google/gemini-2.0-flash-lite-preview-02-05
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

This project uses **OpenRouter** for AI features, which offers:

✅ **Free Models Available:**
- Google Gemini 2.0 Flash Lite (Recommended)
- Meta Llama 2 7B
- Mistral 7B Instruct

The AI utility at `src/utils/openrouter.ts` provides:
- Chess move suggestions
- Position analysis
- Puzzle explanations

**Example Usage:**
```typescript
import { getChessSuggestion } from './utils/openrouter';

const suggestion = await getChessSuggestion(
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  'e2e4 e7e5',
  'beginner'
);
```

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
