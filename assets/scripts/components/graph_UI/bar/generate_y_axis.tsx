import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { scaleLinear, ScaleLinear } from "d3";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";

function Get_Upper_Bound_of_Y_Axis()
{
    console.log(innerHeight)
    let Type = Returning_Graph_Type_From_useParams();
    
    if (Type == "volume")
    {
        switch (innerHeight)
        {
            //Note This only applies to your monitor
            //Note If the zoom level is at 100% which is an innerHeight of 1441 on your monitor, return 192
            //Note If the zoom level is at 150% which is an innerHeight of 960 on your monitor, return 123.5
            //TODO Need to make the screen resize dynamically
            // case 1441:
            //     return 192;
            // case 960:
            //     return 123.5;

            //TODO This formula seems to work, but need to look more in depth
            //Note Got formula by 192-123.5 = 68.5
            //Note Got formula by 1441-960 = 481
            //Note Got formula by 68.5/481 = 0.1424
            //Note Substracting 13.1984 to move the bars up. Found out by testing
            default:
                return (innerHeight * 0.1424) - 13.1984
        }

    }
    else if (Type == "transactions")
    {
        return 125;
    };
};

export function Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type: string): number
{
    switch (Type)
    {
        case "volume":
            return 0;
        case "transactions":
            return 5;
    };

};

export function Generate_Function_of_Y_Axis_for_Bar(): ScaleLinear<number, number, never>
{

    let Upper_Bound = Get_Upper_Bound_of_Y_Axis();

    let [Array_of_Values] = useFetch_Array_of_Values("Y Axis");
    Array_of_Values = Determine_if_Data_Needs_to_be_Sliced(Array_of_Values["ETH"]);

    return scaleLinear()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(Array_of_Values ?? [0])
            .range([0, Upper_Bound])
            .nice();


};
