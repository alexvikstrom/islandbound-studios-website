export type Game = {
    universeId: number;
};

export type FeaturedGame = {
    universeId: number;
    description: string;
}

export type GameCardData = {
    rootPlaceId: number
    name: string;
    icon: string;
    playing: number;
    visits: number;
};

export type FeaturedGameData = {
    rootPlaceId: number
    name: string;
    thumbnail: string;
    description: string;
    playing: number;
    visits: number;
};