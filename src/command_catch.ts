import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandCatch(state:State,...args:string[]){
    const pokemonName = args[0]?.toLowerCase() ?? undefined;
    if(pokemonName === undefined){
        console.log("Provide name for catch command.");
        return
    }
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    let data: Pokemon | undefined;
    try {
        data = await state.pokeAPI.fetchPokemon(pokemonName);
    } catch (error) {
        console.log(`Could not find ${pokemonName}`);
        state.rl.prompt();
        return;
    }
    

    const catchChance = 1 - ((data.base_experience - 30) / (640 - 30));
    
    if(Math.max(0, Math.min(1, catchChance)) > Math.random()){
        console.log(`${data.name} was caught!`);
        state.pokeDex[data.name.toLowerCase()] = data
        console.log(`You may now inspect it with the inspect command.`);
    }
    else{
        console.log(`${data.name} escaped!`);
    }
    state.rl.prompt();
}