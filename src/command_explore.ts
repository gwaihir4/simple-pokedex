import { State } from "./state.js";

export async function commandExplore(state:State,...location:string[]){
    if (location.length !== 1){
        throw new Error("Provide location name for possible encounters");
    }
    const data = await state.pokeAPI.fetchLocation(location[0]);
    const pokemons = data.pokemon_encounters;
    if (pokemons === undefined){
        state.rl.prompt();
        throw new Error ("Unable to fetch pokemons !");
    }
    console.log(`Exploring ${location[0]}...`);
    console.log("Found Pokemon:");
    for(let encounter of pokemons){
        console.log(`- ${encounter.pokemon.name}`)
        
    }
    state.rl.prompt()
}