import { Generate_X_Axis } from "./x_axis";
import { Generate_Y_Axis } from "./y_axis";
import { useFetch_Data } from "../../../custom_hooks/custom_hook";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Plot_Coordinates } from "./plot_coordinates";
import { useGrid } from "../../../custom_hooks/hover_effects";
export interface Data_Format_of_Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
};

export function Setup_Coordinates(): JSX.Element
{
    
    let X_Axis_Generator = Generate_X_Axis();
    let Y_Axis_Generator = Generate_Y_Axis();

    let [Scatter_Data] = useFetch_Data();
    
    let Scatter_Coordinates = Scatter_Data.map(
        (Data_Row: Data_Format_of_Basic_Scatter, index: number): JSX.Element => 
            {

                let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter) => new Date(Data_Row.Date);
                let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

                //Note If falsey, use 0 as default
                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row)) || 0;
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row)) || 0;

                let Key_of_Coordinates = `${index}, ${Data_Row.Hash}`;
                
                let Data_to_Pass_to_Provider = {X_Coordinate, Y_Coordinate, Data_Row};

                return  (
                        <g key={Key_of_Coordinates}>
                            <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider }>
                            { index == 1 ? <Plot_Coordinates /> : null}
                            {/* <Plot_Coordinates /> */}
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
