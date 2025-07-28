export interface IAnyObject {
    [key: string]: any 
}

export interface Product {
  id: string; // UUID
  title: string;
  price: number;
  width?: number | null; // необязательное поле
  height?: number | null; // необязательное поле
  quantity: number;
  image_urls: string[]; // массив URL изображений
  description: string;
  created_at: Date;
  updated_at: Date;
}

interface IBaseNavLink {
    type: 'link' | 'button' | 'dropdown';
    label?: string;
    icon?: string;
}

type INavLink<T = {}> = IBaseNavLink & T;

type ILinkNavLink = INavLink<{ 
    type: 'link' 
}>;

type IButtonNavLink = INavLink<{ 
    type: 'button'; 
    onClick: () => void 
}>;

type IDropdownNavLink = INavLink<{ 
    type: 'dropdown';
    onClick?: () => void; 
    // list: IDropdownList[] 
}>;

export enum NotificationType {
	SUCCESS = "success",
	INFO = "info",
	WARN = "warn",
	ERROR = "error",
}
export interface INotificationItem {
	type: NotificationType,
	message: string;
	hideTitle?: boolean;
	life?: number;
    detail?: string;
}

export interface IServiceError {
    messages: string[],
    error: string,
    errorCode: number
}

export type INavLinks = ILinkNavLink | IButtonNavLink | IDropdownNavLink;
