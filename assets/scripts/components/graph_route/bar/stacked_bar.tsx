import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/coordinates.tsx/bar_coordinates";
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

    let Passing_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis}

    //TODO Name the props better. Get rid of the createContext?
    return(<>
                <Graph_Info.Provider value={ Passing_Context }>
                {/* <Create_Titles_for_Graph /> */}
                <Create_X_Axis_Transactions_Bar />
                <Create_Y_Axis_Bar function_of_y_axis={ Function_of_Y_Axis } type={ Type } />
                <Create_Bar_Coordinates function_of_x_axis={ Function_of_X_Axis } function_of_y_axis={ Function_of_Y_Axis } type={ Type }/>
                </Graph_Info.Provider>
            </>)


}