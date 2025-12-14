import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PokemonDetail } from "@/lib/api";

interface PokemonCardProps {
  pokemon: PokemonDetail;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link
      href={`/${pokemon.name}`}
      className="block h-full transition-transform hover:scale-105"
    >
      <Card className="h-full overflow-hidden border-border bg-card text-card-foreground shadow-sm hover:shadow-md">
        <CardHeader className="p-4 text-center">
          <CardTitle className="capitalize text-lg font-bold">
            {pokemon.name}
          </CardTitle>
          <span className="text-xs text-muted-foreground">
            #{pokemon.id.toString().padStart(3, "0")}
          </span>
        </CardHeader>
        <CardContent className="flex justify-center p-4 bg-muted/20">
          <div className="relative w-32 h-32">
            <Image
              src={
                pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default
              }
              alt={pokemon.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={pokemon.id <= 20}
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2 justify-center p-4">
          {pokemon.types.map((type) => (
            <Badge
              key={type.type.name}
              variant="secondary"
              className={`capitalize type-${type.type.name}`}
            >
              {type.type.name}
            </Badge>
          ))}
        </CardFooter>
      </Card>
    </Link>
  );
}
