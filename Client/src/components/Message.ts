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
        this.el.textContent = this.props.message;
    }
}