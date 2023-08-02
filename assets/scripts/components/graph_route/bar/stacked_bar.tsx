import { Create_X_Axis_for_Stacked_Bar } from "../../graph_UI/axis/bar/x_axis";
import { Create_Y_Axis_for_Stacked_Bar } from "../../graph_UI/axis/bar/y_axis";
import { Create_Stacked_Bar } from "../../graph_UI/coordinates.tsx/bar_coordinates";
import { Create_Titles_for_Graph } from "../../sidebar/container/titles";
import { Generate_Function_of_X_Axis_for_Bar } from "../../graph_UI/axis/bar/generate_x_axis";
import { Generate_Function_of_Y_Axis_for_Bar } from "../../graph_UI/axis/bar/generate_y_axis";
import { Returning_Graph_Type_From_useParams } from "../../graph_UI/axis/helper";
import { Graph_Info } from "./context";

export function Stacked_Bar()
{

    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_Function_of_X_Axis_for_Bar();
    let Function_of_Y_Axis = Generate_Function_of_Y_Axis_for_Bar();

    let Graph_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis}

    //TODO Look at the "context" and see if you need to rename variables. Bascially, clean it up
    return(<>
                <Create_Titles_for_Graph />
                <Graph_Info.Provider value={ Graph_Context }>
                    <Create_X_Axis_for_Stacked_Bar />
                    <Create_Y_Axis_for_Stacked_Bar />
                    <Create_Stacked_Bar />
                </Graph_Info.Provider>
            </>)


}