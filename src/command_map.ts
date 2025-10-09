import { State } from "./state.js";
export async function commandMap(state:State):Promise <void>{
    const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
    const locations = data.results;
    for (let location of locations){
        console.log(location.name);
        state.rl.prompt();
    }
    state.prevLocationsURL = data.previous;
    state.nextLocationsURL = data.next;
}

export async function commandMapb(state:State):Promise <void>{
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        state.rl.prompt();
        return;
    }
    const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    const locations = data.results;
    for (let location of locations){
        console.log(location.name);
        state.rl.prompt();
    }
    state.prevLocationsURL = data.previous;
    state.nextLocationsURL = data.next;
}