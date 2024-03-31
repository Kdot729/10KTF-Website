import { Generate_Scale_Band_X_Axis } from "../axis/x_axis/scale_band_x_axis";
import { Generate_Scale_Linear_Y_Axis } from "../axis/y_axis/generate_y_axis";
import { Returning_Graph_Classification_From_useParams } from "../../../custom_hooks/custom_hook";
import { Generate_Scale_Time_X_Axis } from "../axis/x_axis/scale_time_x_axis";
import { ScaleBand, ScaleTime } from "d3";

export let Setup_Axis = () =>
{
    let Graph_Classification = Returning_Graph_Classification_From_useParams();

    var Function_of_X_Axis;
    let Function_of_Y_Axis = Generate_Scale_Linear_Y_Axis();

    var Shift_to_the_Right: number;
    switch (Graph_Classification)
    {
        case "basic":
            Function_of_X_Axis = Generate_Scale_Time_X_Axis() as ScaleTime<number, number, never>;
            Shift_to_the_Right = 51;
            break;
        default: 
            Function_of_X_Axis = Generate_Scale_Band_X_Axis(Graph_Classification) as ScaleBand<string>;
            let First_X_Tick = Function_of_X_Axis.domain()[0];
            //Note Minus 50 because of the sidebar
            Shift_to_the_Right =  innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));
            break;
    };

    return { Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right }
};