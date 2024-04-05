import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Index_Signature_Scatter } from "../../../type_aliases/api/nonstacked_rectangles";
import { Get_Axis_Context } from "../../../hooks/context/graph_context";
import { ScaleLinear, ScaleTime } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { Determine_Color_Scale } from "../../../utilities/color_scale";

export let Nonstacked_Rectangles = (): JSX.Element =>
{
    let [{Display_Grid, Hide_Grid}] = useGrid(false);

    const {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleTime<number, number, never>, ScaleLinear<number, number, never>>()

    const [Non_Stacked_Rectangle_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    const [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    
    const Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);

    const Non_Stacked_Rectangles = Non_Stacked_Rectangle_Data.map(
        (Each_Rectangle: Index_Signature_Scatter, index: number): JSX.Element => 
            {

                const Key_for_Color_Palette = Each_Rectangle["ETH"];
                const Converted_to_Date = new Date(Each_Rectangle["Date"]);  
                
                //Note If falsey, use 0 as default
                const X_Coordinate = Function_of_X_Axis(Converted_to_Date) + Shift_to_the_Right|| 0;
                const Y_Coordinate = Function_of_Y_Axis(Each_Rectangle["ETH"]) || 0;

                const Key_of_Coordinates = `${index}, ${Each_Rectangle["Hash"]}`;
                
                return  (
                        <g key={Key_of_Coordinates}>
                            <rect x={X_Coordinate} y={Y_Coordinate}
                                width={5} height={5} 
                                fill={Color_Scale(Key_for_Color_Palette)}
                                onMouseEnter={ Display_Grid }
                                onMouseLeave={Hide_Grid}>
                            </rect> 
                        </g>
                        );  
            });
            
    return  (
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="coordinates-container">
                {Non_Stacked_Rectangles}
            </g>
            );
};
