import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";

export function Text_in_Tooltip()
{
    let { Data_Row } = Get_Tooltip_Info();

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {

        let Span_Style =    { 
                                color: "blue",
                                display: "flex",
                                alignItems: "center",
                                marginLeft: "10px"
                            };
                            
        let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;
        let Text_Element = <span key={ Formatted_Text } style={ Span_Style }>{ Formatted_Text }</span>;
        All_Text_Labels.push(Text_Element);
    };

    return All_Text_Labels;
};
