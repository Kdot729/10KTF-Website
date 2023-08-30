import { Generate_X_Axis } from "./x_axis";
import { Generate_Y_Axis } from "./y_axis";
import { useFetch_Data } from "../../../custom_hooks/custom_hook";
import { useState } from "react";
import { Tooltip } from "../tooltip";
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
                let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter) => new Date(Data_Row.Date);
                let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row));
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row));

                let Key_of_Coordinates = `${index}, ${Data_Row.Hash}`;
                
                let Coordinates = {X_Coordinate, Y_Coordinate};
                
                return  (<g key={Key_of_Coordinates}>
                            <circle className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}/>
                        
                            {index ==1 ? <Tooltip coordinate={ Coordinates } info={ Data_Row }/> : null}
                            {/* {index ==1 ? <Tooltip interactionData={Testing } /> : null} */}
                            {/* {index ==1 ? Rect : null} */}    
                        </g>
                        );  
            });
            
    return  (
            <g className="coordinates">
                { Scatter_Coordinates }
            </g>
            );
};
