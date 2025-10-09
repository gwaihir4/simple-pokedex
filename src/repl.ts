import { createInterface } from 'node:readline';
import { getCommands } from './command.js';

export function startREPL():void{
        const commands = getCommands();
        const rl = createInterface({
          input: process.stdin,
          output: process.stdout,
          prompt: "Pokedex >",
        });
        rl.prompt();
        rl.on('line',async (input:string) =>{
            let command = cleanInput(input)[0];
            if(commands[command]){
              try{
                commands[command].callback(commands);
                rl.prompt();
              }catch (e){
                throw new Error(`Error at command execution ${e}`);
              }
            }else{
              console.log(`Unknown command, use 'help' command for proper usage`);
              rl.prompt();
            }
            });
/*          switch(command){
            case "exit":
            commands.exit.callback(commands);
            break;
            case "help":
              commands.help.callback(commands);
              break;
            default:
              console.log("Unknown command");
              break;
          }
          rl.prompt(); */
}

export function cleanInput (input: string): string[] {
    let trim: string = input.trim();
    trim = input.toLowerCase();
    const words: string[] = trim.split(" ").filter(Boolean);
    return words;
}


