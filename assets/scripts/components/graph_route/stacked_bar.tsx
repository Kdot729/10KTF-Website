import { Generate_Scale_Band_X_Axis, Scale_Band_X_Axis } from "../graph_UI/superclass/x_axis/scale_band_x_axis";
import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Axis_Info } from "../../custom_hooks/graph_context";
import { Generate_Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/generate_y_axis";
import { Create_Stacked_Bars } from "../graph_UI/bar/create_stacked_bars";

export function Stacked_Bar(): JSX.Element
{
    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Scale_Band_X_Axis(Type);
    let Function_of_Y_Axis = Generate_Scale_Linear_Y_Axis();

    let First_X_Tick = Function_of_X_Axis.domain()[0];

    //Note Minus 50 because of the sidebar
    let Shift_to_the_Right =  innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

    let Axis_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right }

    return  (
                <Axis_Info.Provider value={Axis_Context}>
                    <Scale_Band_X_Axis />
                    <Scale_Linear_Y_Axis />
                    <Create_Stacked_Bars />
                </Axis_Info.Provider>
            );
};