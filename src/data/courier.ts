import { Coord, isInAlmaty } from '../utils/geo';

export const COURIER_NAME = 'Данияр';

export const RESTAURANT: Coord = { latitude: 43.2567, longitude: 76.9286 };

export const DEMO_DESTINATION: Coord = { latitude: 43.222, longitude: 76.8512 };

function usable(value: Coord | null | undefined): value is Coord {
    return !!value && isInAlmaty(value);
}

export function resolveDestination(order: Coord | null | undefined, user: Coord | null | undefined): Coord {
    if (usable(order)) return order;
    if (usable(user)) return user;
    return DEMO_DESTINATION;
}