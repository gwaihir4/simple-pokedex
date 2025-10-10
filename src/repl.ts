import { initState } from './state.js';

export function startREPL():void{
        const state = initState();
        state.rl.prompt();
        state.rl.on('line',async (input:string) =>{
            let command = cleanInput(input)[0];
            let args = cleanInput(input).slice(1)
            if(state.commands[command]){
              try{
                state.commands[command].callback(state,...args);
                state.rl.prompt();
              }catch (e){
                throw new Error(`Error at command execution ${e}`);
              }
            }else{
              console.log(`Unknown command, use 'help' command for proper usage`);
              state.rl.prompt();
            }
            });
          }
export function cleanInput (input: string): string[] {
    let trim = input.trim();
    trim = trim.toLowerCase();
    const words: string[] = trim.split(" ").filter(Boolean);
    return words;
}
