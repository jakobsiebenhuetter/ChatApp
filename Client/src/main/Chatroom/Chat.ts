import { Message } from "../../components/Message";
import { IMessage } from "../../components/Message-model";

export class Chat {
    el: HTMLElement;
    messages: IMessage[] = [

        {
            id: Math.random().toString(),
            sender: "user",
            message: "Hallo, wie geht es dir?",
            timestamp: new Date()
        },
        {
            id: Math.random().toString(),
            sender: "friend",
            message: "Mir geht es gut, danke! Und dir?",
            timestamp: new Date()
        },
        {
            id: Math.random().toString(),
            sender: "user",
            message: "Auch gut, danke der Nachfrage!",
            timestamp: new Date()
        }
    ];

    constructor() {
        this.el = document.createElement('div');
        this.renderUI();
    }

    renderUI(): void {
        this.el.classList.add('flex', 'flex-col', 'h-[100%]', 'bg-white', 'rounded', 'shadow-lg');
        this.messages.forEach((msg) => {
            const messageWrapper = document.createElement('div');
            messageWrapper.classList.add('p-4', 'flex', msg.sender === 'user' ? 'justify-end' : 'justify-start');
            const message = new Message(msg);
            messageWrapper.appendChild(message.el);
            this.el.appendChild(messageWrapper);
        });
    }
}       