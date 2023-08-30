import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";

export function Text_in_Tooltip()
{
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Translating_Text = {transform: `translate(${X_Coordinate + 15}px, ${Y_Coordinate - 30}px)`};
    let All_Styles = { ...Translating_Text };

    let Text_of_Text = `Hash: ${Data_Row.Hash}`;

    let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>;
    let Testing_ETH = <text style={ All_Styles } color={"white"}>{ Data_Row.ETH }</text>;
    
    return Testing_Address;
};