import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Link } from "react-router-dom";
import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Row_of_Data } from "./row_of_data";
export function Text_in_Tooltip()
{
    let { Data_Row } = Get_Tooltip_Info();

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {
        All_Text_Labels.push(<Row_of_Data key={ Column_Name }Column_Name={ Column_Name } Value_of_Column={ Value_of_Column }/>);
    };

    return All_Text_Labels;
};
