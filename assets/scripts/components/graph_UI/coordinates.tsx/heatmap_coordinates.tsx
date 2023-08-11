import { useFetch_Data } from "../../data/custom_hooks/custom_hook";

import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "../axis/bar/generate_y_axis";
import { scaleSequential, interpolatePuBu, min, max } from "d3";
import { Extract_Upper_Bound_from_Data, Extract_Lower_Bound_of_Data } from "../../data/manipulation";
import { useFetch_Array_of_Values } from "../../data/custom_hooks/custom_hook";
export function Create_Heatmap()
{
    let [Heatmap_Data] = useFetch_Data();
    Heatmap_Data = Heatmap_Data.slice(0, 4);

    let [ETH_Values] = useFetch_Array_of_Values("Day of Week Total ETH");
    let Minimum = min(ETH_Values)
    let Maximum = max(ETH_Values)
    // let max = Extract_Upper_Bound_from_Data(Heatmap_Data, "Day of Week Total ETH");
    // let min = Extract_Lower_Bound_of_Data(Heatmap_Data, "Day of Week Total ETH");

    let Heatmap_Color = scaleSequential()
                        .interpolator(interpolatePuBu)
                        .domain([Minimum, Maximum]);





    let Inner_Loop_for_Rectangle_Elements = (Outer_Row_of_Data: any, Assigned_Hex_Color: Hex_Color,  Day_of_Week: string): JSX.Element => 
    {
        return Outer_Row_of_Data.map(
            (Inner_Row_of_Data: Inner_Row_of_Data): JSX.Element => 
            {
                // console.log(Inner_Row_of_Data)
                let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                
                //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                let Starting_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[0]);
                let Ending_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[1]);
                
                let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
                let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                
                let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`;

                //Note If value is "falsy" then use 0
                let X_Parameter_for_Translating = (Function_of_X_Axis(X_Tick_Value) + (Function_of_X_Axis.bandwidth() / 2)) || 0;

                let Transforming_and_Translating = `translate(${X_Parameter_for_Translating}, ${Y_Position + 10})`;

                //TODO Figure how get text inside the bar
                let Rectangle_Element = <g key={ Key_for_Rectangle_Element }>
                                            <rect x={ Function_of_X_Axis(X_Tick_Value) } y={ Y_Position }
                                                width={ Function_of_X_Axis.bandwidth() } height={ Height_of_Bar }>
                                            </rect>
                                            {/*TODO Add text later */}
                                            {/* <text transform={Transforming_and_Translating} color={"black"}>{ Day_of_Week }</text>  */}
                                        </g>
                                        

                return Rectangle_Element;
            }
        )
    }


    //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
    //TODO Need to figure what type "Outer_Row_of_Data" is
    let Heatmap_Grid = Heatmap_Data.map((Outer_Row_of_Data: any): JSX.Element => 
                            {
                                // console.log(Outer_Row_of_Data)

                                // let Key_for_Group_Element = `${Outer_Row_of_Data.key}-${Assigned_Hex_Color}`;

                                return (
                                    <g key={ Key_for_Group_Element } fill={ Assigned_Hex_Color }>
                                        { Inner_Loop_for_Rectangle_Elements(Outer_Row_of_Data, Assigned_Hex_Color, Outer_Row_of_Data.key) }
                                    </g>
                                    );
                            });
        
    
    return(
        <g className="stacked-bars">
            { Heatmap_Grid }
        </g>
        )
};
