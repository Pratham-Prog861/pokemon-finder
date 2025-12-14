"use client";

import { useState, useMemo, useEffect } from "react";
import {
  PokemonDetail,
  getPokemonDetail,
  getPokemonByType,
  PokemonListResult,
} from "@/lib/api";
import { PokemonCard } from "@/components/PokemonCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface PokemonGridProps {
  initialPokemon: PokemonDetail[];
  allPokemonList: PokemonListResult[];
}

const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "grass",
  "electric",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "steel",
  "dark",
  "fairy",
  "stellar",
  "unknown",
];

export function PokemonGrid({
  initialPokemon,
  allPokemonList,
}: PokemonGridProps) {
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);

  // New state for type-based filtering
  const [typeList, setTypeList] = useState<PokemonListResult[] | null>(null);
  const [visibleCount, setVisibleCount] = useState(20);
  const [displayedPokemon, setDisplayedPokemon] =
    useState<PokemonDetail[]>(initialPokemon);

  // Fetch pokemon list for selected type
  useEffect(() => {
    const fetchByType = async () => {
      if (selectedType) {
        setLoading(true);
        try {
          const list = await getPokemonByType(selectedType);
          setTypeList(list);
        } catch (error) {
          console.error("Failed to fetch type list", error);
        } finally {
          setLoading(false);
        }
      } else {
        setTypeList(null);
      }
    };
    fetchByType();
  }, [selectedType]);

  // Compute the current list of pokemon to show (names/urls only)
  const filteredList = useMemo(() => {
    let list = selectedType ? typeList || [] : allPokemonList;

    if (searchQuery) {
      const lower = searchQuery.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(lower));
    }

    return list;
  }, [selectedType, typeList, allPokemonList, searchQuery]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(20);
  }, [selectedType, searchQuery]);

  // Fetch details for the visible slice
  useEffect(() => {
    const fetchDetails = async () => {
      // If we are showing the initial state (no filters, first 20), use initialPokemon to save a fetch
      if (
        !selectedType &&
        !searchQuery &&
        visibleCount === 20 &&
        initialPokemon.length > 0
      ) {
        setDisplayedPokemon(initialPokemon);
        return;
      }

      setLoading(true);
      try {
        const slice = filteredList.slice(0, visibleCount);
        if (slice.length === 0) {
          setDisplayedPokemon([]);
          return;
        }

        const details = await Promise.all(
          slice.map((p) => getPokemonDetail(p.name))
        );
        setDisplayedPokemon(details);
      } catch (error) {
        console.error("Failed to fetch details", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchDetails, 300);
    return () => clearTimeout(timeoutId);
  }, [filteredList, visibleCount, selectedType, searchQuery, initialPokemon]);

  const loadMorePokemon = () => {
    setVisibleCount((prev) => prev + 20);
  };

  const hasMore = visibleCount < filteredList.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-8 items-center w-full max-w-5xl mx-auto mb-8">
        <div className="relative w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search all Pokemon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-lg rounded-full border-2 shadow-sm focus-visible:ring-offset-0 transition-shadow hover:shadow-md"
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          <Button
            variant={selectedType === null ? "default" : "outline"}
            onClick={() => setSelectedType(null)}
            size="sm"
            className="rounded-full px-6"
          >
            All
          </Button>
          {POKEMON_TYPES.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              onClick={() =>
                setSelectedType(selectedType === type ? null : type)
              }
              size="sm"
              className={`capitalize rounded-full px-4 transition-all duration-300 ${
                selectedType === type
                  ? `type-${type} ring-2 ring-offset-2 ring-${type}`
                  : "hover:bg-muted"
              }`}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayedPokemon.map((p) => (
          <div key={p.id} className="h-[300px]">
            <PokemonCard pokemon={p} />
          </div>
        ))}
        {loading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="h-[300px]">
              <Skeleton className="h-full w-full rounded-xl" />
            </div>
          ))}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-8">
          <Button onClick={loadMorePokemon} disabled={loading} size="lg">
            {loading ? "Loading..." : "Load More Pokemon"}
          </Button>
        </div>
      )}

      {displayedPokemon.length === 0 && !loading && (
        <div className="text-center py-10 text-muted-foreground">
          No Pokemon found matching your criteria.
        </div>
      )}
    </div>
  );
}
