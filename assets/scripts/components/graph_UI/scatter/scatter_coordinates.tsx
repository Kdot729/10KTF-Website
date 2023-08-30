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
                // const [interactionData, setInteractionData] = useState<any | null>(null);

                let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter) => new Date(Data_Row.Date);
                let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row));
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row));

                let Key_of_Coordinates = `${index}, ${Data_Row.Hash}`;

                // let Get_Coordinates = () => // Each time the circle is hovered hover...
                // setInteractionData({ // ... update the interactionData state with the circle information
                //   X_Coordinate,
                //   Y_Coordinate,
                //   ETH: Data_Row.ETH,
                // });

                // let Reset_Coordinates = () => setInteractionData(null);
                let Testing = { // ... update the interactionData state with the circle information
                    X_Coordinate,
                    Y_Coordinate,
                    ETH: Data_Row.ETH,
                  }

                  


                let Translating_Div = {transform: `translate(${X_Coordinate}px , ${Y_Coordinate + 20}px)`};
                let All_Styles = { ...Translating_Div }
                
                let Rect = <rect x={ X_Coordinate } y={ Y_Coordinate} opacity={ 0.4 }
                                width={ 100 } height={ 100}> c
                            </rect>;
                let Testing_Div = <text style={ All_Styles } color={"white"}>fdsfsd</text>

                let Conditional = <>
                                    {Rect }
                                    {Testing_Div}
                                   
                                    </>


                return  (<>
                            <circle key={Key_of_Coordinates} className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}/>
                        
                            {index ==1 ? Conditional : null}
                            {/* {index ==1 ? <Tooltip interactionData={Testing } /> : null} */}
                            {/* {index ==1 ? Rect : null} */}    
     
                        </>
                        );  
            });
            
    return  (
            <g className="coordinates">
                { Scatter_Coordinates }
            </g>
            );
};
