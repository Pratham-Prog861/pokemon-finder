# Pokemon Finder ⚡️

A stunning, modern Pokedex application built with **Next.js 16**, **Tailwind CSS**, and **TypeScript**. This project fetches data from the [PokéAPI](https://pokeapi.co/) to provide a seamless and beautiful experience for exploring Pokémon.

![Project Preview](https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png)
_(Note: Replace this link with an actual screenshot of your app after pushing)_

## 🚀 Features

- **Global Search**: Instantly find any Pokémon by name, even if it's not currently loaded.
- **Type Filtering**: Filter Pokémon by their elemental type (Fire, Water, Electric, etc.).
- **Infinite Scroll**: Smoothly load more Pokémon as you scroll.
- **Modern UI/UX**: Glassmorphism effects, dynamic background colors based on Pokémon types, and smooth animations.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
- **Detailed Stats**: View base stats with animated progress bars, evolution chains, and abilities.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/) (Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Fetching**: Native `fetch` with caching strategies.

## 📦 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/pokemon-finder.git
   cd pokemon-finder
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the app in action.

## 📂 Project Structure

```bash
src/
├── app/              # App Router pages and layouts
│   ├── [pokemon]/    # Dynamic route for Pokemon details
│   ├── globals.css   # Global styles and Tailwind directives
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page (Grid view)
├── components/       # Reusable UI components
│   ├── ui/           # Shadcn UI primitives
│   ├── PokemonCard.tsx
│   └── PokemonGrid.tsx
├── lib/              # Utility functions and API calls
│   ├── api.ts        # PokéAPI fetch functions
│   └── utils.ts      # Helper functions
└── types/            # TypeScript definitions
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for the comprehensive Pokémon data.
