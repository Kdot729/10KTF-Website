import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Axis_Info } from "../../custom_hooks/graph_context";
import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Create_Scatter } from "../graph_UI/scatter/coordinates/create_scatter";
import { Generate_Scale_Time_X_Axis, Scale_Time_X_Axis } from "../graph_UI/superclass/x_axis/scale_time_x_axis";
import { Generate_Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/generate_y_axis";
import { Setup_Axis } from "../graph_UI/superclass/setup_axis";


export function Default_Scatter_Component(): JSX.Element
{
    let Axis_Context = Setup_Axis();

    return  (
            <Axis_Info.Provider value={Axis_Context}>
            <Scale_Time_X_Axis />
            <Scale_Linear_Y_Axis />
            <Create_Scatter />
            </Axis_Info.Provider>
            );
};

