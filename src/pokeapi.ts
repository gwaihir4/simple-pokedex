import { Cache } from "./pokecache.js";
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  #cache: Cache;

  constructor(intervalMs = 1000) {
    this.#cache = new Cache(intervalMs);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    let locationAreasUrl =`${PokeAPI.baseURL}/location-area`
    if(pageURL){
        locationAreasUrl = pageURL;
    }

    const cached  = this.#cache.get<ShallowLocations>(locationAreasUrl)
    if(cached !== undefined){
        return cached;
    } 

    const response = await fetch(locationAreasUrl,{
        method: "GET",
    })
    if(!response.ok){
        throw new Error (`Failed to fetch locations ${response.status}, ${response.statusText}`);
    }
    const locations = await response.json() as ShallowLocations;
    this.#cache.add(locationAreasUrl, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationURL = `${PokeAPI.baseURL}/location-area/${locationName}`

    const cached  = this.#cache.get<Location>(locationURL)
    if(cached !== undefined){
        return cached;
    } 

    const response = await fetch(locationURL,{
        method:"GET",
    })
    if(!response.ok){
        throw new Error (`Failed to fetch location data ${response.status}, ${response.statusText}`);
    }

    const location = await response.json() as Location;
    this.#cache.add<Location>(locationURL, location);
    return location
  }
  
  async fetchPokemon(pokemonName: string): Promise<Pokemon>{
    const pokemonURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`
    if(pokemonName === undefined){
        throw new Error ("Need Pokemon name for fetching.")
    }
    const cached = this.#cache.get<Pokemon>(pokemonName);
    if(cached !== undefined){
        return cached;
    }

    const response = await fetch(pokemonURL,{
        method: "GET",
    })
    if(!response.ok){
        throw new Error ("Failed to fetch pokemon data by name.");
    }
    const pokemon = await response.json();
    this.#cache.add<Pokemon>(pokemonName,pokemon);
    return pokemon;
  }

  stop() {
    // cleanup
    this.#cache.stopReapLoop();
  }

}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];
};

export type Location = {
    id: number;
    name: string;
    game_index: number;
    location: {
        name:string;
        url: string;
    }
    names: {
        name:string;
        language:{
            name:string;
            url: string;
        }
    }[];
    pokemon_encounters?: {
        pokemon:{
            name:string;
            url: string;

        };
        version_details: any[];
    }[];
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        stat: {
            name: string;
        };
        base_stat: number;
    }[];
    types: {
        type: {
            name:string;
        };
    }[]
}