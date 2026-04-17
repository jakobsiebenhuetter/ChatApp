import { Emitter } from "./Emitter";


type Position = 'left' | 'right';

interface IButtonProps {
    shape?: 'circle' | 'rounded';
    hover?:  boolean,
    text?: string,
    icon?: string,
    textColor?: string,
    bgColor?: string,
    iconPosition?: Position;
    border?: string,
    borderRadius?: string
    disabled?: boolean,
    width?: string,
    height?: string,
    color?: string,
}

export interface IButton {
    el: HTMLElement;
    props: IButtonProps;
    onClick?: (params: any) => void,
    tooltip?: string,
};

export class Button extends Emitter implements IButton {
    props: IButtonProps;
    disabled?: boolean
    el: HTMLElement;

    constructor(props: IButtonProps = {}) {
        super();
        this.el = document.createElement('div');
        const defaultProps: IButtonProps = {
            shape: 'rounded',
            hover: true,
            text: '',
            icon: '',
            width: 'w-[50px]',
            height: 'h-[50px]',
            color: 'bg-gray-200',
        };

        this.props = {
            ...defaultProps,
            ...props
        };

        this.build();
        this.bindListener();
    }

    build(): void {
        this.el.classList.add('flex', 'justify-center', 'items-center', 'cursor-pointer', 'rounded-full',  this.props.color ? this.props.color : '', this.props.width ? this.props.width : '', this.props.height ? this.props.height : '');
        
        if(this.props.icon) {   
            this.el.innerHTML = this.props.icon;
        }
    }

    bindListener(): void {

        this.el?.addEventListener('click', () => {
            this.pub('click',
                {
                    component: this,
                }
            );
        });

        
    }

    onClick(handler: (params: any) => void): void {
        this.on('click', handler);
    }
}