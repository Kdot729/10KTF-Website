import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Plot_Scatter } from "./plot_scatter";
import { Data_Format_of_Basic_Scatter } from "../../../../type_aliases/graph/scatter";
import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { Plot_Rectangles } from "../../bar/plot_rectangles";
import { ScaleBand, ScaleLinear } from "d3";

export let Rectangles = (): JSX.Element =>
{
    let { Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>()

    let [Scatter_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    let Scatter_Coordinates = Scatter_Data.map(
        (Dataset_of_Scatter: Data_Format_of_Basic_Scatter, index: number): JSX.Element => 
            {

                let Key_for_Color_Palette = Dataset_of_Scatter.ETH;
                let Converted_to_Date = new Date(Dataset_of_Scatter.Date);  
                
                let Testing = Converted_to_Date.toString();
                //Note If falsey, use 0 as default
                let X_Coordinate = Function_of_X_Axis(Testing) + Shift_to_the_Right|| 0;
                let Y_Coordinate = Function_of_Y_Axis(Dataset_of_Scatter.ETH) || 0;

                let Key_of_Coordinates = `${index}, ${Dataset_of_Scatter.Hash}`;
                
                let Data_to_Pass_to_Provider =  {
                                                X_Coordinate, 
                                                Y_Coordinate, 
                                                Key_for_Color_Palette,
                                                Width: 5,
                                                Height: 5,
                                                Ordinal_Domain,
                                                Graph_Classification
                                                };

                return  (
                        <g key={Key_of_Coordinates}>
                            <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider }>
                            <Plot_Rectangles />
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
