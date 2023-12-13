import { Create_X_Axis_for_Stacked_Bar } from "../graph_UI/bar/x_axis";
import { Create_Y_Axis_for_Stacked_Bar } from "../graph_UI/bar/y_axis";
import { Create_Stacked_Bar } from "../graph_UI/bar/bar_coordinates";
import { Generate_Function_of_X_Axis } from "../graph_UI/superclass/x_axis/generate_x_axis";
import { Generate_Function_of_Y_Axis_for_Bar } from "../graph_UI/bar/generate_y_axis";
import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Graph_Info } from "../../custom_hooks/graph_context";

export function Stacked_Bar(): JSX.Element
{

    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Function_of_X_Axis()
                            .paddingInner(0.03)
                            .align(0.5);
    let Function_of_Y_Axis = Generate_Function_of_Y_Axis_for_Bar();

    let Graph_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis}

    return  (
            <>
                <Graph_Info.Provider value={ Graph_Context }>
                    <Create_X_Axis_for_Stacked_Bar />
                    <Create_Y_Axis_for_Stacked_Bar />
                    <Create_Stacked_Bar />
                </Graph_Info.Provider>
            </>
            );
};