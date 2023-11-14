import { Create_X_Axis_for_Stacked_Bar } from "../graph_UI/bar/x_axis";
import { Create_Y_Axis_for_Stacked_Bar } from "../graph_UI/bar/y_axis";
import { Create_Stacked_Bar } from "../graph_UI/bar/bar_coordinates";
import { Create_Titles_for_Graph } from "../graph_UI/title/titles";
import { Generate_Function_of_X_Axis_for_Bar } from "../graph_UI/bar/generate_x_axis";
import { Generate_Function_of_Y_Axis_for_Bar } from "../graph_UI/bar/generate_y_axis";
import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Graph_Info } from "../../custom_hooks/graph_context";

export function Stacked_Bar()
{

    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Function_of_X_Axis_for_Bar();
    let Function_of_Y_Axis = Generate_Function_of_Y_Axis_for_Bar();

    let Graph_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis}

    return(<>
                <Create_Titles_for_Graph />
                <Graph_Info.Provider value={ Graph_Context }>

                    {/*Note Below is old implemenation of the stacked bar */}
                    {/* <Create_X_Axis_for_Stacked_Bar />
                    <Create_Y_Axis_for_Stacked_Bar /> */}
                    {/* <Create_Stacked_Bar /> */}
                </Graph_Info.Provider>
            </>)


}