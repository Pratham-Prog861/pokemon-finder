
export interface PokemonListResult {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListResult[];
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  is_hidden: boolean;
  slot: number;
  ability: {
    name: string;
    url: string;
  };
}

export interface PokemonSprites {
  front_default: string;
  back_default: string | null;
  front_shiny: string | null;
  back_shiny: string | null;
  other: {
    'official-artwork': {
      front_default: string;
    };
    home: {
      front_default: string;
    };
  };
}

export interface PokemonDetail {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
  species: {
    name: string;
    url: string;
  };
}

export interface PokemonSpecies {
  flavor_text_entries: {
    flavor_text: string;
    language: {
      name: string;
    };
  }[];
  evolution_chain: {
    url: string;
  };
  genera: {
    genus: string;
    language: {
      name: string;
    };
  }[];
}

export interface EvolutionChainLink {
  species: {
    name: string;
    url: string;
  };
  evolves_to: EvolutionChainLink[];
}

export interface EvolutionChain {
  chain: EvolutionChainLink;
}

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) {
    throw new Error('Failed to fetch pokemon list');
  }
  return response.json();
}

export async function getAllPokemonList(): Promise<PokemonListResult[]> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=10000`);
  if (!response.ok) {
    throw new Error('Failed to fetch all pokemon');
  }
  const data: PokemonListResponse = await response.json();
  return data.results;
}

export async function getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
  const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon detail for ${nameOrId}`);
  }
  return response.json();
}

export async function getPokemonSpecies(id: number): Promise<PokemonSpecies> {
  const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon species for ${id}`);
  }
  return response.json();
}

export async function getPokemonSpeciesByUrl(url: string): Promise<PokemonSpecies> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon species from ${url}`);
  }
  return response.json();
}

export async function getEvolutionChain(url: string): Promise<EvolutionChain> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch evolution chain');
  }
  return response.json();
}

interface TypePokemonEntry {
  slot: number;
  pokemon: PokemonListResult;
}

export async function getPokemonByType(type: string): Promise<PokemonListResult[]> {
  const response = await fetch(`${BASE_URL}/type/${type}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch type ${type}`);
  }
  const data = await response.json();
  return data.pokemon.map((p: TypePokemonEntry) => p.pokemon);
}
