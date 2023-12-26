import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Axis_Info } from "../../custom_hooks/graph_context";
import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Create_Scatter } from "../graph_UI/scatter/coordinates/create_scatter";
import { Generate_Scale_Time_X_Axis, Scale_Time_X_Axis } from "../graph_UI/superclass/x_axis/scale_time_x_axis";
import { Generate_Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/generate_y_axis";


export function Default_Scatter_Component(): JSX.Element
{
    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Scale_Time_X_Axis();
    let Function_of_Y_Axis = Generate_Scale_Linear_Y_Axis();

    let Shift_to_the_Right = 51;
    let Axis_Context = { Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right }

    return  (
            <Axis_Info.Provider value={Axis_Context}>
            <Scale_Time_X_Axis />
            <Scale_Linear_Y_Axis />
            <Create_Scatter />
            </Axis_Info.Provider>
            );
};

