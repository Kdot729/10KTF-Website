import { Generate_X_Axis, Create_X_Axis } from "../graph_UI/bar/axis/x_axis";
import { Create_Y_Axis } from "../graph_UI/superclass/y_axis/y_axis";
// import { Create_Stacked_Bar } from "../graph_UI/bar/bar_coordinates";
import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";
import { Graph_Info } from "../../custom_hooks/graph_context";
import { Generate_Y_Axis } from "../graph_UI/superclass/y_axis/generate_y_axis";
import { Create_Transactions_Stacked_Bar } from "../graph_UI/bar/transactions_coordinates";
import { Create_Stacked_Bar } from "../graph_UI/bar/testing";
export function Stacked_Bar(): JSX.Element
{
    let Type = Returning_Graph_Type_From_useParams();

    let Function_of_X_Axis = Generate_X_Axis();
    let Function_of_Y_Axis = Generate_Y_Axis();

    let Graph_Context = {Type, Function_of_X_Axis, Function_of_Y_Axis}

    if (Type == "volume")
    {
    return  (
                <Graph_Info.Provider value={ Graph_Context }>
                    <Create_X_Axis />
                    <Create_Y_Axis />
                    <Create_Stacked_Bar />
                </Graph_Info.Provider>
            );
    }
    else if (Type == "transactions")
    {
    return  (
            <Graph_Info.Provider value={ Graph_Context }>
            <Create_X_Axis />
            <Create_Y_Axis />
            <Create_Stacked_Bar />
            </Graph_Info.Provider>
            );
    }
};