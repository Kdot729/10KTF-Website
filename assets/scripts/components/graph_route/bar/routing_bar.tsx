import { Returning_Graph_Type_From_useParams } from "../../graph_UI/axis/helper"
import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/coordinates.tsx/bar_coordinates";
import { Create_Titles_for_Graph } from "../../sidebar/container/titles";
import { Generate_Function_to_Create_X_Axis_for_Bar, Generate_Function_to_Create_Y_Axis_for_Bar } from "../../graph_UI/axis/bar/axis_generator";
import { createContext } from "react";

// export let Graph_Context = createContext({});

export function Routing_Bar()
{
    let Data_Info = Determine_Data_Info();

    let Function_to_Create_X_Axis = Generate_Function_to_Create_X_Axis_for_Bar();
    let Function_to_Create_Y_Axis = Generate_Function_to_Create_Y_Axis_for_Bar();

    let Testing = {
                    Function_to_Create_X_Axis: Function_to_Create_X_Axis,
                    Function_to_Create_Y_Axis: Function_to_Create_Y_Axis
                    }
    return(<>
            {/* <Graph_Context.Provider value={ Testing }> */}
                <Create_Titles_for_Graph />
                <Create_X_Axis_Transactions_Bar x_axis={ Function_to_Create_X_Axis } translate={ Data_Info.Translate_X_Group_Y_Parameter }/>
                <Create_Y_Axis_Bar y_axis={ Function_to_Create_Y_Axis } translate={ Data_Info.Translate_Y_Group_Number_to_Subtract }/>
                <Create_Bar_Coordinates x_axis={ Function_to_Create_X_Axis } y_axis={ Function_to_Create_Y_Axis } translate={ Data_Info.Translate_Y_Group_Number_to_Subtract}/>
            {/* </Graph_Context.Provider>   */}
        </>)


}

function Determine_Data_Info()
{
    let Type = Returning_Graph_Type_From_useParams();


    if (Type == "volume")
    {
        return {
                    Translate_X_Group_Y_Parameter: 0,
                    Translate_Y_Group_Number_to_Subtract: 0
                }
    }
    else if (Type == "transactions")
    {
        return {
                    Translate_X_Group_Y_Parameter: -35,
                    Translate_Y_Group_Number_to_Subtract: 5
                }
    }
}