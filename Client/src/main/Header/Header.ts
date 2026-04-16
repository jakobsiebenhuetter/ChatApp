import { Emitter } from "../../components/Emitter";

export class Header extends Emitter{
    el: HTMLElement;
    constructor() {
        super();
        this.el = document.createElement('div');
        this.el.setAttribute('id', 'Header');
        this.renderUI();
        this.addListeners();
    }

    private renderUI(): void {
        this.el.classList.add('flex','flex-col','align-center','h-[100%]','w-[100px]','bg-slate-300');
        this.bindIcons();
    }

    private addListeners(): void {}

    private bindIcons(): void {
        const icons = [1,2,3];
        icons.forEach((icon) => {
            const iconEl = document.createElement('div');
            iconEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
            </svg>`;

            iconEl.classList.add('flex','justify-center','align-center','icon',`icon-${icon}`,'m-4','p-2','bg-white','rounded','cursor-pointer','text-center','hover:bg-gray-200');
            
            this.el.appendChild(iconEl);

        });
    }
}