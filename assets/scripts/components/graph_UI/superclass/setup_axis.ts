import { Generate_Scale_Band_X_Axis } from "./x_axis/scale_band_x_axis";
import { Generate_Scale_Linear_Y_Axis } from "./y_axis/generate_y_axis";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

export let Setup_Axis = () =>
{
    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Scale_Band_X_Axis(Type);
    let Function_of_Y_Axis = Generate_Scale_Linear_Y_Axis();

    let First_X_Tick = Function_of_X_Axis.domain()[0];
    //Note Minus 50 because of the sidebar
    let Shift_to_the_Right =  innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

    return { Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right }
};