import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { EvolutionChainLink, getPokemonDetail } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";

interface EvolutionChainDisplayProps {
  chain: EvolutionChainLink;
}

async function EvolutionNode({ speciesName }: { speciesName: string }) {
  let pokemon;
  try {
    pokemon = await getPokemonDetail(speciesName);
  } catch {
    return <span>{speciesName}</span>;
  }

  return (
    <Link href={`/${pokemon.name}`} className="group">
      <div className="flex flex-col items-center gap-2">
        <div className="relative w-24 h-24 transition-transform group-hover:scale-110">
          <Image
            src={
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default
            }
            alt={pokemon.name}
            fill
            className="object-contain"
          />
        </div>
        <span className="capitalize font-medium group-hover:text-primary">
          {pokemon.name}
        </span>
      </div>
    </Link>
  );
}

export function EvolutionChainDisplay({ chain }: EvolutionChainDisplayProps) {
  const renderChain = (node: EvolutionChainLink) => {
    return (
      <div className="flex flex-col md:flex-row items-center gap-4">
        <EvolutionNode speciesName={node.species.name} />

        {node.evolves_to.length > 0 && (
          <div className="flex flex-col gap-4">
            {node.evolves_to.map((next) => (
              <div
                key={next.species.name}
                className="flex flex-col md:flex-row items-center gap-4"
              >
                <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 md:rotate-0" />
                {renderChain(next)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card>
      <CardContent className="p-6 flex justify-center overflow-x-auto">
        {renderChain(chain)}
      </CardContent>
    </Card>
  );
}
