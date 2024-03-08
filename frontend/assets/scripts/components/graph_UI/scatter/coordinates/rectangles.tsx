import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Data_Format_of_Basic_Scatter } from "../../../../type_aliases/graph/scatter";
import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { ScaleLinear, ScaleTime } from "d3";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { Determine_Color_Scale } from "../../bar/plot_rectangles";
import { Setup_Foreign_Object } from "../../bar/setup_foreign_object";

export let Rectangles = (): JSX.Element =>
{
    let { Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } = Get_Axis_Context<ScaleTime<number, number, never>, ScaleLinear<number, number, never>>()

    let [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);
    let [Scatter_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    
    let Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);

    let Scatter_Coordinates = Scatter_Data.map(
        (Dataset_of_Scatter: Data_Format_of_Basic_Scatter, index: number): JSX.Element => 
            {

                let Key_for_Color_Palette = Dataset_of_Scatter.ETH;
                let Converted_to_Date = new Date(Dataset_of_Scatter.Date);  
                
                //Note If falsey, use 0 as default
                let X_Coordinate = Function_of_X_Axis(Converted_to_Date) + Shift_to_the_Right|| 0;
                let Y_Coordinate = Function_of_Y_Axis(Dataset_of_Scatter.ETH) || 0;

                let Key_of_Coordinates = `${index}, ${Dataset_of_Scatter.Hash}`;
                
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
                { Scatter_Coordinates }
            </g>
            );
};
