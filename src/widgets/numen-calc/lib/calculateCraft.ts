export interface Inventory {
    dust: number;
    fragment: number;
    prism: number;
    essence: number;
}

export function calculateNumen( fragment_limit: number, inventory?: Inventory ) {
    const numens = Math.floor( fragment_limit / 52 );
    const fragments = numens * 52;
    const spheres = numens;
    const essence = Math.max( 0, numens - (inventory?.essence ?? 0) );
    const prism = Math.max( 0, essence * 3 + numens * 3 - (inventory?.prism ?? 0) );
    const fragment = Math.max( 0, prism * 3 + numens * 9 - (inventory?.fragment ?? 0) );
    const dust = Math.max( 0, fragment * 5 + numens * 45 - (inventory?.dust ?? 0) );

    return {
        fragments,
        numens,
        spheres,
        craft: {
            dust,
            fragment,
            prism,
            essence,
        },
        result: {
            dust: numens * 45,
            fragment: numens * 9,
            prism: numens * 3,
            essence: numens,
        },
    };
}