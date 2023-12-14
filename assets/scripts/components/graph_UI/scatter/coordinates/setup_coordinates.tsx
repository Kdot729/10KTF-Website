import { Generate_X_Axis } from "../../superclass/x_axis/generate_x_axis";
import { Generate_Y_Axis } from "../../superclass/y_axis/generate_y_axis";
import { useFetch_Data } from "../../../../custom_hooks/custom_hook";
import { Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Plot_Coordinates } from "./plot_coordinates";
import { Data_Format_of_Basic_Scatter } from "../../../../type_annotations/graph/scatter";
import { Get_Graph_Context } from "../../../../custom_hooks/graph_context";

export function Setup_Coordinates(): JSX.Element
{
    
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();

    let X_Axis_Generator = Generate_X_Axis(Type);
    let Y_Axis_Generator = Generate_Y_Axis();

    let [Scatter_Data] = useFetch_Data();
    
    let Scatter_Coordinates = Scatter_Data.map(
        (Dataset_of_Scatter: Data_Format_of_Basic_Scatter, index: number): JSX.Element => 
            {

                let Arrow_Function_for_X_Values = (Dataset_of_Scatter: Data_Format_of_Basic_Scatter) => new Date(Dataset_of_Scatter.Date);
                let Arrow_Function_for_Y_Values = (Dataset_of_Scatter: Data_Format_of_Basic_Scatter) => Dataset_of_Scatter.ETH;

                //Note If falsey, use 0 as default
                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Dataset_of_Scatter)) || 0;
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Dataset_of_Scatter)) || 0;

                let Key_of_Coordinates = `${index}, ${Dataset_of_Scatter.Hash}`;
                
                let Amount_of_Rows_for_Tooltip = Object.keys(Dataset_of_Scatter).length;
                let Data_to_Pass_to_Provider = {X_Coordinate, Y_Coordinate, Dataset_of_Scatter, Amount_of_Rows_for_Tooltip};

                return  (
                        <g key={Key_of_Coordinates}>
                            <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider }>
                            <Plot_Coordinates />
                            </Tooltip_Info.Provider>
                        </g>
                        );  
            });
            
    return  (
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="coordinates-container">
                { Scatter_Coordinates }
            </g>
            );
};
