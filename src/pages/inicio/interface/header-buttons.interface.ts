export interface HeaderButtonsContent {
    buttons: Button[];
    firstButton: ButtonImage;
}

export interface Button {
    title: string; 
    routeToNavigate: string; 
}

export interface ButtonImage {
    image: string; 
    routeToNavigate: string; 
    alt: string; 
}