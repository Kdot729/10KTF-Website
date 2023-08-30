import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Rectangle_of_Tooltip() 
{    
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 50})`
    
    let Height_of_Rectangle = Amount_of_Keys * 25;

    let Rectangle_Tooltip = <rect transform={ Translating_Rectangle_Element } opacity={ 0.4 }
                                    width={ 600 } height={ Height_of_Rectangle} />;

    return Rectangle_Tooltip;
};