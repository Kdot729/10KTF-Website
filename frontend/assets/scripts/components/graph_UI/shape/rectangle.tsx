import { Hex_or_RGB } from "../../../type_aliases/css/color"

type Deconstruct_Rectangle_Parameters = {
                                            X_Coordinate: number, Y_Coordinate: number,
                                            Width: number, Height: number, Color: Hex_or_RGB,
                                            Mouse_Enter: () => void, Mouse_Leave: () => void
                                        }
            
export const Rectangle = ({X_Coordinate, Y_Coordinate, Width, Height, Color, Mouse_Enter, Mouse_Leave}: Deconstruct_Rectangle_Parameters): JSX.Element =>
{
    return (
            <rect x={X_Coordinate} y={Y_Coordinate}
                width={Width} height={Height} 
                fill={Color}
                onMouseEnter={Mouse_Enter}
                onMouseLeave={Mouse_Leave}>
            </rect>
            )
}