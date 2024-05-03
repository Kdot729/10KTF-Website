import { CSSProperties } from "react";
import { Hex_or_RGB } from "./color";

export type Z_Index =   Pick<CSSProperties, "zIndex"> &
                        {zIndex: `${number}`};

export type Border_Radius = Pick<CSSProperties, "borderRadius"> &
                            {
                                borderRadius: Using_Pixels;
                            };

export type Using_Pixels = `${number}px`;

export type Format_of_Border = `${Using_Pixels} solid ${Hex_or_RGB}`;

export type Outline_Border = Pick<CSSProperties, "outline"> &
                            {
                                outline: Format_of_Border;
                            };

type backgroundColor = Pick<CSSProperties, "backgroundColor">
export interface Background_Color extends Pick<CSSProperties, "backgroundColor"> 
{
    backgroundColor: Hex_or_RGB;
};

export type Background_is_Transparent =     Pick<CSSProperties, "backgroundColor"> &
                                            {
                                                backgroundColor: "transparent";
                                            };

export type Translate_Alias = `translate(${number}, ${number})`;