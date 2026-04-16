import { Emitter } from "../../components/Emitter";

import { Input } from "../../components/Input";

import { socket } from './MessageService';
import { Message } from "../../components/Message";

export class ChatRoom extends Emitter {
    el: HTMLElement;
    input: Input;

    constructor() {
        super();
        this.el = document.createElement('div');
        this.input = new Input({});
        this.el.setAttribute('id', 'ChatRoom');
        this.renderUI();
        this.bindListener();
    }

    private renderUI(): void {
        this.el.classList.add('flex', 'flex-col', 'h-[100%]','w-[75%]', 'bg-white', 'rounded', 'shadow-lg');
        this.el.append(this.input.el);
    }

    private bindListener(): void {
        
        socket.on("message", (message: any) => {
         // ...
        });

        socket.on('messageHistory', (messages: any) => {
            console.log("Received message history:", messages);

            this.el.querySelectorAll('.msg').forEach((msgEl) => msgEl.remove());

            messages.forEach((msgObj: any) => {
                const message = new Message(msgObj);
                this.el.appendChild(message.el);
            });
        });

        this.input.onEnter((params) => {
            this.pub('messageSent');
            this.input.setValue('');
            socket.emit("message",  params.inputValue);
        });
    }

    private onMessageSent(handler: (message: string) => void): void {
        this.on('messageSent', handler);
    }
}