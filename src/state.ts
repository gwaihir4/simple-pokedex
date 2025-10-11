import { createInterface, type Interface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string | null;
    prevLocationsURL?: string | null;
    pokeDex: Record<string, Pokemon>;
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State,...args: string[]) => Promise<void>;
};

export function initState(): State{
    const rl = createInterface({input: process.stdin, output: process.stdout, prompt: "Pokedex> "});
    const commands: Record<string, CLICommand> = {
            exit: {
              name: "exit",
              description: "Exit the Pokedex",
              callback: commandExit,
            },
            help: {
                name: "help",
                description: "Displays a help message",
                callback: commandHelp,
            },
            map: {
                name: "map",
                description: "Returns the locations (location-area endpoint)",
                callback: commandMap,
            },
            mapb: {
                name: "map",
                description: "Displays the previous 20 locations (location-area endpoint)",
                callback: commandMapb,
            },
            explore: {
                name: "explore",
                description: "Displays the location-area endpoints pokemons list",
                callback: commandExplore,
            },
            catch:{
                name: "catch",
                description: "Throws pokeball to a pokemon (catch pikachu)",
                callback: commandCatch,
            },
            inspect:{
                name:"inspect",
                description: "Displays the pokemon information",
                callback: commandInspect,
            },
            pokedex:{
                name: "pokedex",
                description: "Displays the pokemons in your pokedex",
                callback: commandPokedex,
            }
    }
    const pokeDex : Record<string, Pokemon> = {}
    const pokeAPI = new PokeAPI();
    const nextLocationsURL = null;
    const prevLocationsURL = null;
    return {rl, commands, pokeAPI, nextLocationsURL, prevLocationsURL, pokeDex}
}