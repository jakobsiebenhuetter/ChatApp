
interface IEvent {
    [key: string]: (e?: any) => void;
}

export class Emitter {
    events: IEvent = {};

    on(name: string, fn: (e?: any) => void) {
        if (typeof this.events[name] !== 'function') {
            this.events[name] = fn;
        }
    }

    pub(name: string, data?: any) {
        if(typeof this.events[name] === 'function') {
            this.events[name](data);
        }
    }

    remove() {}

}