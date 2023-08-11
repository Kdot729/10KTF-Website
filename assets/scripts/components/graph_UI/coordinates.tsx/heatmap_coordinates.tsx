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
