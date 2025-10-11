import { State } from "./state.js";

export async function commandInspect(state: State, ...args:string[]): Promise<void>{
    const pokemonName = args[0]?.toLowerCase() ?? undefined;
    if(pokemonName === undefined){
        console.log("Provide a name for inspection");
        return;
    }
    const pokemonData = state.pokeDex[pokemonName];
    console.log(`Name: ${pokemonData.name}`);
    console.log(`Height: ${pokemonData.height}`);
    console.log(`Weight: ${pokemonData.weight}`);
    console.log(`Stats:`);
    for(let k in pokemonData.stats){
        const stat = pokemonData.stats[k];
        console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for(let k in pokemonData.types){
        const type = pokemonData.types[k].type
        console.log(`- ${type.name}`)
    }
}