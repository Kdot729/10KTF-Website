import { useGrid } from "../../../hooks/hover_effects";
import { Hex_or_RGB } from "../../../type_aliases/css/color"

type Deconstruct_Rectangle_Parameters = {
                                            X_Coordinate: number, Y_Coordinate: number,
                                            Width: number, Height: number, Color: Hex_or_RGB
                                        }
            
export const Rectangle = ({X_Coordinate, Y_Coordinate, Width, Height, Color}: Deconstruct_Rectangle_Parameters): JSX.Element =>
{
    const [{Display_Grid, Hide_Grid}] = useGrid(false);

    return (
            <rect x={X_Coordinate} y={Y_Coordinate}
                width={Width} height={Height} 
                fill={Color}
                onMouseEnter={Display_Grid}
                onMouseLeave={Hide_Grid}>
            </rect>
            )
}