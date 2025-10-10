
export type CacheEntry<T> ={
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number){
        this.#interval = interval;
        this.#startReapLoop();
        //console.log("Reap Started")
        setTimeout(() => this.#reap(), this.#interval);
    }

    add<T>(key:string, val: T):void{
        this.#cache.set(key, {createdAt: Date.now(), val});
    };

    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key);
        return entry ? (entry.val as T) : undefined;
    }

    #reap() {
    const cutoff = Date.now() - this.#interval;
    for (const [key, entry] of this.#cache.entries()) {
        if (entry.createdAt < cutoff) {
        this.#cache.delete(key);
            }
        }
    }


    #startReapLoop(){
        if (this.#reapIntervalId){
            return
        }
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval)
    }

    stopReapLoop(){
        if(this.#reapIntervalId){
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }

}