import { getPokemonList, getPokemonDetail, getAllPokemonList } from "@/lib/api";
import { PokemonGrid } from "@/components/PokemonGrid";

export default async function Home() {
  const initialList = await getPokemonList(20, 0);
  const initialPokemon = await Promise.all(
    initialList.results.map((p) => getPokemonDetail(p.name))
  );
  const allPokemonList = await getAllPokemonList();

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary drop-shadow-lg">
            PokemonFinder
          </h1>
          <p className="text-muted-foreground text-lg">
            Find your favorite Pokemon and explore their stats!
          </p>
        </header>

        <PokemonGrid
          initialPokemon={initialPokemon}
          allPokemonList={allPokemonList}
        />
      </div>
    </main>
  );
}
