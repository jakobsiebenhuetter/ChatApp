import { Emitter } from "../../components/Emitter";

import { Input } from "../../components/Input";

import { socket } from './MessageService';
import { Chat } from "./Chat";

export class ChatRoom extends Emitter {
    el: HTMLElement;
    input: Input;
    footer: HTMLElement;
    // body: HTMLElement;
    body: Chat;

    constructor() {
        super();
        this.el = document.createElement('div');
        // this.body = document.createElement('div');
        this.body = new Chat();
        this.footer = document.createElement('div');
        this.input = new Input({});
        this.el.setAttribute('id', 'ChatRoom');
        this.renderUI();
        this.bindListener();
    }

    private renderUI(): void {
        this.el.classList.add('flex', 'flex-col', 'h-[100%]','w-[75%]', 'bg-white', 'rounded', 'shadow-lg');
        // this.body.classList.add('flex', 'flex-col', 'p-4', 'gap-2', 'overflow-y-auto', 'h-[calc(100%-60px)]');

        this.footer.append(this.input.el);
        this.footer.classList.add('p-4');
        this.el.append(this.body.el, this.footer);
    }

    private bindListener(): void {
        
        socket.on("message", (message: any) => {
         // ...
        });

        socket.on('messageHistory', (messages: any) => {
            console.log("Received message history:", messages);

            // this.el.querySelectorAll('.msg').forEach((msgEl) => msgEl.remove());

            // messages.forEach((msgObj: any) => {
            //     const message = new Message(msgObj);
            //     this.body.appendChild(message.el);
            // });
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