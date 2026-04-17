import { Emitter } from "./Emitter";
import { Button } from "./Button";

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
    button: Button;

    constructor(props?: IInputProps) {
        super();
        const icon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org"><path d="M22 2L11 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        this.button = new Button({icon: icon});
        const defaults: IInputProps = {
            height: 'h-[40px]',
            placeholder: 'Sende eine Nachricht...',
            buttonText: '',
        }
        this.props = {...props, ...defaults}

        this.renderUI();
        this.bindListener();
    }

    private renderUI(): void {
        this.el.classList.add('flex', 'bg-emerald-100', 'rounded-4xl', 'p-1', 'mr-1.5', 'min-w-[200px]', this.props.width ? this.props.width : 'w-full');
        
        
        this.el.append(this.button.el, this.input);
        
        this.input.type = 'text';
        this.input.placeholder = this.props.placeholder ? this.props.placeholder : '';
        this.input.classList.add('p-4', this.props.width ? this.props.width : 'w-full', 'h-[40px]', 'focus:outline-none', 'text-xl');
        
        // this.button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>`;
        
        // this.button.el.classList.add('w-[40px]','flex', 'justify-center', 'items-center', 'cursor-pointer', 'bg-emerald-500', 'rounded-full');     
        this.el.append(this.input, this.button.el);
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

        this.button.onClick(() => {
            console.log('Nachricht gesendet');
        });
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