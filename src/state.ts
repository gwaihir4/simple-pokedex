import { createInterface, type Interface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    rl: Interface;
    commands: Record<string,CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string | null;
    prevLocationsURL?: string | null; 
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State,...args: string[]) => Promise<void>;
};

export function initState(): State{
    const rl = createInterface({input: process.stdin, output: process.stdout, prompt: "Pokedex >"});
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
            }
    }
    const pokeAPI = new PokeAPI();
    const nextLocationsURL = null;
    const prevLocationsURL = null;
    return {rl, commands, pokeAPI, nextLocationsURL, prevLocationsURL}
}