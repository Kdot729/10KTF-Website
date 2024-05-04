import { CSSProperties } from "react";
import { Hex_or_RGB } from "./color";
import { Override_CSSProperties } from "./grid";

export type Pixel_Number = `${number}px`

export type Z_Index = Override_CSSProperties<"zIndex", `${number}`>

export type Border_Radius = Override_CSSProperties<"borderRadius", Pixel_Number>

export type Format_of_Border = `${Pixel_Number} solid ${Hex_or_RGB}`

export type Outline_Border = Override_CSSProperties<"outline", Format_of_Border>

export type Background_Color = Override_CSSProperties<"backgroundColor", Hex_or_RGB>

export type Translate_Alias = `translate(${number}, ${number})`