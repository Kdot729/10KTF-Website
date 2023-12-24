import { useFetch_Data } from "../../../custom_hooks/custom_hook";
import { scaleSequential, interpolatePuBu, extent } from "d3";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Generate_Function_of_X_Axis_for_Heatmap } from "./x_axis";
import { Generate_Y_Axis_for_Heatmap } from "./y_axis";
import { Get_Axis_Context } from "../../../custom_hooks/graph_context";
interface Format_of_Heatmap_Data
{
    [key: string]: number | string;
    "Month Year": string;
    "Weekday Name": string;
    "Weekday Total ETH": number;

}

export function Create_Heatmap(): JSX.Element
{

    let { Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } =  Get_Axis_Context();
    let [Heatmap_Data] = useFetch_Array_of_Values("Data to Create Coordinates");

    // //Note Minimum is first index. Maximum is second index
    // let Minimum_and_Maximum = extent(ETH_Values)

    let Heatmap_Color = scaleSequential()
                        .interpolator(interpolatePuBu)
                        .domain([0, 400]);

    let Heatmap = Heatmap_Data.map((row: Format_of_Heatmap_Data, index: number): JSX.Element => 
                            {

                                //Note Translate parameter will be 0 while we're still fetching the data
                                let X_Parameter_for_Translating = Function_of_X_Axis(row["Month Year"]) || 0;
                                let Y_Parameter_for_Translating = Function_of_Y_Axis(row["Weekday Name"]) || 0;

                                let Rectangle_Width = Function_of_X_Axis.bandwidth();
                                let Rectangle_Height = 50;

                                let Box_Color = Heatmap_Color(row["Weekday Total ETH"]);

                                let Translating_Rectangle = `translate(${X_Parameter_for_Translating + Shift_to_the_Right}, ${ Y_Parameter_for_Translating })`;

                                let Rectangle_Element = <rect key={ index } transform={ Translating_Rectangle }
                                                            width={ Rectangle_Width }
                                                            height={ Rectangle_Height }
                                                            fill={ Box_Color } />

                                // return <></>
                                return Rectangle_Element                                 
                            });
        
    
    return (<g className="heatmap">
                { Heatmap }
            </g>)
};
