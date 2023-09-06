export type Hex_Color = `#${string}`;

export type RGB_Color = `rgb(${number}, ${number}, ${number})`;

export type RGB_Color_with_Alpha = `rgb(${number}, ${number}, ${number}, ${number})`;

export type Hex_or_RGB = Hex_Color | RGB_Color | RGB_Color_with_Alpha;