import { Emitter } from "./Emitter";

export class List extends Emitter {
    el: HTMLElement;
    
    constructor() {
        super();
        this.el = document.createElement('div');
        this.el.setAttribute('id', 'List');
        this.renderUI();
        this.addListeners();
    }

    private renderUI(): void {
        this.el.classList.add('flex', 'flex-col', 'h-[100%]', 'min-w-80','bg-green-50', 'p-4', 'overflow-y-auto');
    }

    private addListeners(): void {
        this.on('itemClick', (e) => {
            console.log('Item clicked:', e);
        });
    }
}