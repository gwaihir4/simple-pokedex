import { PokeAPI, Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandPokedex(state:State):Promise<void>{
    if(Object.keys(state.pokeDex).length === 0 ){
        console.log("Pokedex is empty");
    }
    for(const key in state.pokeDex){
        const p = state.pokeDex[key];
        console.log(`- ${p.name}`);
    }
    state.rl.prompt();
}