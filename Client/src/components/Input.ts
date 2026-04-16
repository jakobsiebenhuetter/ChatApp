import { Emitter } from "./Emitter";


interface IInputProps {
    width?: string,
    height?: string,
    placeholder?:string,
    buttonText?: string,     
}

export class Input extends Emitter {
    protected props: IInputProps = {};
    el = document.createElement('div');
    input: HTMLInputElement = document.createElement('input');
    button: HTMLButtonElement = document.createElement('button');

    constructor(props?: IInputProps) {
        super();

        const defaults: IInputProps = {
            width: 'max-w-[500px]',
            height: 'h-[40px]',
            placeholder: 'Sende eine Nachricht...',
            buttonText: '',
        }
        this.props = {...props, ...defaults}

        this.renderUI();
        this.bindListener();
    }

    private renderUI(): void {
        this.el.classList.add('flex', 'flex-row', 'bg-emerald-100', 'rounded-4xl', 'p-1', 'mr-1.5', 'min-w-[200px]', this.props.width ? this.props.width : 'max-w-[500px]');
        this.el.append(this.button, this.input);
        
        this.input.type = 'text';
        this.input.placeholder = this.props.placeholder ? this.props.placeholder : '';
        this.input.classList.add(this.props.width ? this.props.width : 'w-[100px]', 'h-[40px]', 'focus:outline-none', 'text-xl');
        
        this.button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>`;
        this.button.classList.add('w-[50px]','flex', 'justify-center', 'items-center', 'cursor-pointer');     
        this.el.append(this.button, this.input);
    }

    bindListener(): void {
        this.input.onkeydown = (e) => {
            if(e.key === 'Enter') {

                this.pub('enter', {
                    event: e,
                    inputValue: this.input.value,
                    component: this
                });
            }
        }
    }

    setValue(value: string): void {
        this.input.value = value;
    };

    getValue(): string {
        return this.input.value;
    }

    onEnter(handler: (params?: any) => void): void {
        this.on('enter', handler);
    }
}





// export class Filter extends Event {
//     protected props: Record<string, any> = {};
//     el: HTMLElement = document.createElement('div');
//     filterInput: HTMLInputElement = document.createElement('input');
//     filterButton: HTMLButtonElement = document.createElement('button');
//     // width: string = 'md:max-w-[700px]';
    
//     height: number = 40;
//     placeholder: string = 'Suchen...';
//     buttonText: string = '';

//     constructor(props?: Record<string, any>) {
//         super();

//         const defaults = {
//             // width: this.width,
//             height: this.height,
//             placeholder: this.placeholder,
//             buttonText: this.buttonText,
//         }

//         this.props = {
//             ...defaults,
//             ...props
//         };

//         this.renderUI();
//     }

//     renderUI(): void {
//         this.el.classList.add('flex', 'flex-row', 'bg-white', 'rounded-4xl', 'p-1', 'mr-1.5', 'min-w-[200px]', this.props.width ? this.props.width : 'max-w-[500px]');
        
//         this.filterInput.type = 'text';
//         this.filterInput.placeholder = this.props.placeholder;
//         this.filterInput.classList.add(this.props.width, 'h-[40px]', 'focus:outline-none', 'text-xl');
        
//         this.filterButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>`;
//         this.filterButton.classList.add('w-[50px]','flex', 'justify-center', 'items-center', 'cursor-pointer');     
//         this.el.append(this.filterButton, this.filterInput);

//         this.filterButton.onclick = (e) => {
//             this.publish('filter', {
//                 event: e,
//                 inputValue: this.filterInput.value
//             });
//         };

//         this.filterInput.onkeydown = (e) => {
//             if(e.key === 'Enter') {
//                 this.publish('filter', {
//                     event: e,
//                     inputValue: this.filterInput.value
//                 });
//             };
//         }
//     }

//     getElement(): HTMLElement {
//         return this.el;
//     }

//     getValue(): string {
//         return this.filterInput.value;
//     }

//     setValue(value: string): void {
//         this.filterInput.value = value;
//     }

//     onFilter(handler: (params?: Record<string, any>) => void): void {
//         this.subscribe('filter', handler);
//     }

// }