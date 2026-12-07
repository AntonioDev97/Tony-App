export interface IProjectItem {
    title: string;
    description: string;
    stack: string[];
    link?: string; // case study page; without it the card is not clickable
    imgUrl: string;
    highlights?: string[];
}