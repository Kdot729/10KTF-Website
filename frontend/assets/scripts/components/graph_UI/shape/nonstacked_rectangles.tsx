import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Index_Signature_Scatter } from "../../../type_aliases/api/nonstacked_rectangles";
import { ScaleSequential } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { Sequential_Scale } from "../../../type_aliases/api/api";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Undefined_Context_Alias } from "../../../type_aliases/context";
import { Desconstruct_Non_Stacked_Rectangles } from "../../../type_aliases/axis";
import { Hex_or_RGB } from "../../../type_aliases/css/color";
import { Rectangle } from "./rectangle";

export const Nonstacked_Rectangles = (): JSX.Element =>
{
    const ETH_Literal = "ETH"
    const Diameter = 5
    const [{Display_Grid, Hide_Grid}] = useGrid(false);

    const {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Use_Context<Undefined_Context_Alias, Desconstruct_Non_Stacked_Rectangles>(Undefined_Context)

    const [Non_Stacked_Rectangle_Data] = useFetch_Array_of_Values<Index_Signature_Scatter[]>("Data to Create Coordinates");
    const [Ordinal_Domain] = useFetch_Array_of_Values<Sequential_Scale>("Ordinal Domain");

    const Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain) as ScaleSequential<string, never>;

    const Non_Stacked_Rectangles = Non_Stacked_Rectangle_Data.map(
        (Each_Rectangle: Index_Signature_Scatter, index: number): JSX.Element => 
            {

                const Key_for_Color_Palette: number = Each_Rectangle[ETH_Literal];
                const Date_Object = new Date(Each_Rectangle["Date"]);  
                
                //Note If falsey, use 0 as default
                const X_Coordinate = Function_of_X_Axis(Date_Object) + Shift_to_the_Right|| 0;
                const Y_Coordinate = Function_of_Y_Axis(Each_Rectangle[ETH_Literal]) || 0;
                
                const Fill_Rectangle = Color_Scale(Key_for_Color_Palette) as Hex_or_RGB

                return  (
                        <g key={index}>
                            <Rectangle X_Coordinate={X_Coordinate} Y_Coordinate={Y_Coordinate} 
                            Width={Diameter} Height={Diameter} 
                            Color={Fill_Rectangle} 
                            Mouse_Enter={Display_Grid} Mouse_Leave={Hide_Grid} />
                        </g>
                        );  
            });
            
    return <g id="coordinates-container">{Non_Stacked_Rectangles}</g>;
};
