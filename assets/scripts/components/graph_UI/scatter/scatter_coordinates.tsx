import { Generate_X_Axis } from "./x_axis";
import { Generate_Y_Axis } from "./y_axis";
import { useFetch_Data } from "../../../custom_hooks/custom_hook";
import { Rectangle_of_Tooltip } from "./tooltip/rectangle_of_tooltip";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Text_in_Tooltip } from "./tooltip/text_in_tooltip";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { useState } from "react";
import { Plots } from "./plots";
interface Data_Format_of_Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
}

export function Create_Scatter_Coordinates()
{
    

    let X_Axis_Generator = Generate_X_Axis();
    let [Scatter_Data] = useFetch_Data();
    
    let Y_Axis_Generator = Generate_Y_Axis();


    let Scatter_Coordinates = Scatter_Data.map((Data_Row: Data_Format_of_Basic_Scatter, index: number) => 
            {

                // let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

                let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter) => new Date(Data_Row.Date);
                let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

                //Note If not defined use 0 as default
                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row)) || 0;
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row)) || 0;

                let Key_of_Coordinates = `${index}, ${Data_Row.Hash}`;
                
                let Data_to_Pass_to_Provider = {X_Coordinate, Y_Coordinate, Data_Row};

                let Tooltip =   <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider }>
                                    <Rectangle_of_Tooltip />
                                    <Text_in_Tooltip />
                                </Tooltip_Info.Provider>;

                return  (
                        <g key={Key_of_Coordinates}>
                            <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider }>
                            <Plots />
                            </Tooltip_Info.Provider>
                            {/* <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }/> */}
                            {/* onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }/>
                            { isToggle ? Tooltip : null } */}
                            {/* {index ==1 ? Tooltip : null}  */}
                        </g>
                        );  
            });
            
    return  (
            <g className="coordinates">
                { Scatter_Coordinates }
            </g>
            );
};
