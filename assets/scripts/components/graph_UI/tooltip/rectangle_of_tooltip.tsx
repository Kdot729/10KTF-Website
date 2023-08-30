import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Rectangle_of_Tooltip() 
{    
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Translating_Text = {transform: `translate(${X_Coordinate + 15}px, ${Y_Coordinate - 30}px)`};
    let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 50})`
    let All_Styles = { ...Translating_Text };
    
    let Height_of_Rectangle = Amount_of_Keys * 25;

    let Rectangle_Tooltip = <rect transform={ Translating_Rectangle_Element } opacity={ 0.4 }
                                    width={ 600 } height={ Height_of_Rectangle} />;

    let Text_of_Text = `Hash: ${Data_Row.Hash}`;

    let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>
    let Testing_ETH = <text style={ All_Styles } color={"white"}>{ Data_Row.ETH }</text>

    let Conditional =   <>
                            { Rectangle_Tooltip }
                            { Testing_Address }
                        </>;

    return Conditional;
};