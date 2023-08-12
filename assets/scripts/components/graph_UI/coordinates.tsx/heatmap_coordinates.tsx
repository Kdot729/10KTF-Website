import { useFetch_Data } from "../../data/custom_hooks/custom_hook";
import { scaleSequential, interpolatePuBu, extent } from "d3";
import { Extract_Upper_Bound_from_Data, Extract_Lower_Bound_of_Data } from "../../data/manipulation";
import { useFetch_Array_of_Values } from "../../data/custom_hooks/custom_hook";
import { Generate_Function_of_X_Axis_for_Heatmap } from "../axis/heatmap/x_axis";
import { Generate_Y_Axis_for_Heatmap } from "../axis/heatmap/y_axis";


interface Heatmap_Data
{
    [key: string]: number | string;
    "Month Year": string;
    "Name of Day": string;
    "Day of Week Total ETH": number;

}

export function Create_Heatmap()
{

    let [Heatmap_Data] = useFetch_Data();
    // Heatmap_Data = Heatmap_Data.slice(0, 20);

    let [ETH_Values] = useFetch_Array_of_Values("Day of Week Total ETH");

    //Note Minimum is first index. Maximum is second index
    let Minimum_and_Maximum = extent(ETH_Values)
    console.log(Minimum_and_Maximum)

    let Heatmap_Color = scaleSequential()
                        .interpolator(interpolatePuBu)
                        .domain(Minimum_and_Maximum);

    let X_Axis_Generating = Generate_Function_of_X_Axis_for_Heatmap();
    let Y_Axis_Genereating = Generate_Y_Axis_for_Heatmap();

    let Heatmap_Grid = Heatmap_Data.map((row: Heatmap_Data, index: number): JSX.Element => 
                            {

                                //Note Translate parameter will be 0 while we're still fetching the data
                                let X_Parameter_for_Translating = X_Axis_Generating(row["Month Year"]) || 0;
                                let Y_Parameter_for_Translating = Y_Axis_Genereating(row["Name of Day"]) || 0;

                                let Rectangle_Width = X_Axis_Generating.bandwidth();
                                let Rectangle_Height = Y_Axis_Genereating.bandwidth();

                                let Box_Color = Heatmap_Color(row["Day of Week Total ETH"]);

                                let Translating_Rectangle = `translate(${ X_Parameter_for_Translating }, ${ Y_Parameter_for_Translating })`;

                                let Rectangle_Element = <rect key={ index } transform={ Translating_Rectangle }
                                                            width={ Rectangle_Width }
                                                            height={ Rectangle_Height }
                                                            fill={ Box_Color } />

                                return Rectangle_Element                                 
                            });
        
    
    return(
        <g className="heatmap-boxes">
            { Heatmap_Grid }
        </g>
        )
};
