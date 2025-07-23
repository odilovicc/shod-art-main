export interface IAnyObject {
    [key: string]: any 
}
export type Product = {
    id: number;
    name: string;
    size: string;
    price: number;
    originalPrice: number | null; // null, если нет скидки
    rating: number;
    reviews: number;
    tags: string[]; // Метки, например: "Limited Offer", "Top Rated"
    imageUrl: string;
    description: string;
};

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
