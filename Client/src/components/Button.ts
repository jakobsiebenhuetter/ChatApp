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
    el: HTMLElement | null;
    props: IButtonProps;
    onClick?: (params: any) => void,
    tooltip?: string,
};

export class Button extends Emitter implements IButton {
    props: IButtonProps;
    disabled?: boolean
    el: HTMLElement | null = null;

    constructor(props: IButtonProps = {}) {
        super();

        const defaultProps: IButtonProps = {
            shape: 'rounded',
            hover: true,
            text: '',
            icon: '',
            width: 'w-[100px]',
            height: 'h-[100px]',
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
        this.el = document.createElement('div');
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