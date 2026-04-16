import '../styles/styles.css';

import { Header } from "./Header/Header";
import { ChatRoom } from "./Chatroom/ChatRoom";
import { List } from '../components/List';

import { Emitter } from '../components/Emitter';

export class App extends Emitter {
    el: HTMLElement;

    private static instance: App | null = null;
    private constructor() {
        super();
        this.el = document.createElement('div');
        this.el.setAttribute('id', 'Chatapp');
        this.el.classList.add('flex', 'justify-row', 'w-screen', 'h-screen');
        
        const header = new Header();
        const sidebar = new List();
        const chatroom = new ChatRoom();
        this.el.append(header.el, sidebar.el, chatroom.el);
 
        document.body.querySelector('#app')?.append(this.el);
    }

    static initApp(): App {
        if (!App.instance) {
            App.instance = new App();
            console.log("App instance created");
        }
        return App.instance;
    }
}
