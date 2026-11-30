export type Coord = {
    latitude: number;
    longitude: number;
};

const ALMATY_BOUNDS = {
    minLat: 43.15,
    maxLat: 43.4,
    minLon: 76.75,
    maxLon: 77.1,
};

export function isInAlmaty({ latitude, longitude }: Coord): boolean {
    return (
        latitude >= ALMATY_BOUNDS.minLat &&
        latitude <= ALMATY_BOUNDS.maxLat &&
        longitude >= ALMATY_BOUNDS.minLon &&
        longitude <= ALMATY_BOUNDS.maxLon
    );
}