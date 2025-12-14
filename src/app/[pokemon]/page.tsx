import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  getPokemonDetail,
  getPokemonSpeciesByUrl,
  getEvolutionChain,
} from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EvolutionChainDisplay } from "@/components/EvolutionChainDisplay";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ pokemon: string }>;
}

export default async function PokemonDetailPage({ params }: PageProps) {
  const { pokemon: pokemonName } = await params;
  const pokemon = await getPokemonDetail(pokemonName);
  const species = await getPokemonSpeciesByUrl(pokemon.species.url);
  const evolutionChain = await getEvolutionChain(species.evolution_chain.url);

  const flavorText = species.flavor_text_entries
    .find((entry) => entry.language.name === "en")
    ?.flavor_text.replace(/\f/g, " ");

  const genus = species.genera.find(
    (entry) => entry.language.name === "en"
  )?.genus;

  const totalStats = pokemon.stats.reduce(
    (acc, stat) => acc + stat.base_stat,
    0
  );

  return (
    <main className="min-h-screen bg-background pb-12">
      <div className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <div
          className={`absolute inset-0 type-${pokemon.types[0].type.name} opacity-80`}
        />

        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-background" />

        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size-[20px_20px]" />

        <div className="absolute top-6 left-6 z-20">
          <Link href="/">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
        </div>

        <div className="relative z-10 text-center space-y-2 animate-in fade-in zoom-in duration-700 mt-3">
          <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto drop-shadow-2xl filter hover:scale-105 transition-transform duration-300">
            <Image
              src={
                pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default
              }
              alt={pokemon.name}
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black capitalize text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] tracking-tight">
              {pokemon.name}
            </h1>
            <div className="flex gap-3 justify-center">
              {pokemon.types.map((type) => (
                <Badge
                  key={type.type.name}
                  className={`text-lg px-6 py-1.5 capitalize type-${type.type.name} border-2 border-white/30 shadow-lg backdrop-blur-sm`}
                >
                  {type.type.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-5xl mx-auto w-full px-4 mt-16 relative z-20">
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-16 rounded-2xl bg-muted/80 backdrop-blur-md p-1.5 shadow-lg border border-white/10">
            <TabsTrigger
              value="about"
              className="text-lg rounded-xl font-bold data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm transition-all"
            >
              About
            </TabsTrigger>
            <TabsTrigger
              value="stats"
              className="text-lg rounded-xl font-bold data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm transition-all"
            >
              Base Stats
            </TabsTrigger>
            <TabsTrigger
              value="evolution"
              className="text-lg rounded-xl font-bold data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm transition-all"
            >
              Evolution
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="about"
            className="mt-8 space-y-6 animate-in slide-in-from-bottom-4 duration-500"
          >
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Pokedex Entry</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl leading-relaxed text-muted-foreground italic">
                  &quot;{flavorText || "No description available."}&quot;
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl">Data</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      Species
                    </span>
                    <span className="font-bold text-lg">{genus}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      Height
                    </span>
                    <span className="font-bold text-lg">
                      {pokemon.height / 10} m
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      Weight
                    </span>
                    <span className="font-bold text-lg">
                      {pokemon.weight / 10} kg
                    </span>
                  </div>
                  <div className="flex justify-between items-start border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      Abilities
                    </span>
                    <div className="text-right space-y-1">
                      {pokemon.abilities.map((a) => (
                        <div
                          key={a.ability.name}
                          className="capitalize font-bold"
                        >
                          {a.ability.name}{" "}
                          {a.is_hidden && (
                            <span className="text-xs text-muted-foreground font-normal ml-1 bg-muted px-1.5 py-0.5 rounded-full">
                              Hidden
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl">Training</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      Base Experience
                    </span>
                    <span className="font-bold text-lg">
                      {pokemon.base_experience || "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground font-medium">
                      National ID
                    </span>
                    <span className="font-bold text-lg">
                      #{pokemon.id.toString().padStart(4, "0")}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent
            value="stats"
            className="mt-8 animate-in slide-in-from-bottom-4 duration-500"
          >
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center justify-between">
                  <span>Base Stats</span>
                  <Badge
                    variant="secondary"
                    className="text-base px-4 py-1 font-bold"
                  >
                    Total: {totalStats}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {pokemon.stats.map((stat) => (
                  <div
                    key={stat.stat.name}
                    className="grid grid-cols-12 gap-4 items-center group"
                  >
                    {/* Label */}
                    <div className="col-span-12 md:col-span-3 font-bold text-muted-foreground uppercase tracking-wider text-xs md:text-sm group-hover:text-foreground transition-colors">
                      {stat.stat.name.replace("-", " ")}
                    </div>

                    {/* Progress Bar */}
                    <div className="col-span-10 md:col-span-8">
                      <Progress
                        value={Math.min(100, stat.base_stat)}
                        className="h-4 bg-muted/50 rounded-full overflow-hidden"
                        indicatorClassName={`type-${pokemon.types[0].type.name} group-hover:brightness-110`}
                      />
                    </div>

                    {/* Value */}
                    <div className="col-span-2 md:col-span-1 text-right font-black text-lg">
                      {stat.base_stat}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent
            value="evolution"
            className="mt-8 animate-in slide-in-from-bottom-4 duration-500"
          >
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm p-6">
              <EvolutionChainDisplay chain={evolutionChain.chain} />
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
