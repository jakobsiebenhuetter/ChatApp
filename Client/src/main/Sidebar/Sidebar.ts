export class Sidebar {
    el: HTMLElement | null = null;
    constructor() {
        this.render();
    }

    render(): void {
        this.el = document.createElement('div');
        this.el.setAttribute('id', 'Sidebar');
    }
}