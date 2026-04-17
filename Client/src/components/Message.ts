import { IMessage } from "./Message-model";


export class Message {
    props: IMessage;
    el: HTMLElement = document.createElement('div');

    constructor(attrs: IMessage) {
        this.props = attrs;
        this.renderUI();
    }

    renderUI(): void {
        this.el.setAttribute('class', 'msg');
        this.el.classList.add('p-2', 'm-2', 'bg-gray-200', 'rounded');
        const timeStamp = document.createElement('span');
        const role = document.createElement('span');

        timeStamp.innerText = new Date().toLocaleTimeString();
        role.innerText = this.props.sender;
        this.el.innerText = this.props.message;
    }

    setColor(color: string): void {
        this.el.classList.add(color);
    }
}