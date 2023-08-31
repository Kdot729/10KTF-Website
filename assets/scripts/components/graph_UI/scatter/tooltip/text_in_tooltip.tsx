import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Link } from "react-router-dom";

export function Text_in_Tooltip()
{
    let { Data_Row } = Get_Tooltip_Info();

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {

        // return Create_Link_for_Text(Column_Name, Value_of_Column)
        // let Span_Style =    { 
        //                         color: "blue",
        //                         display: "flex",
        //                         alignItems: "center",
        //                         marginLeft: "10px"
        //                     };
                            
        // let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;
        // let Text_Element = <span key={ Formatted_Text } style={ Span_Style }>{ Formatted_Text }</span>;
        All_Text_Labels.push(Create_Link_for_Text(Column_Name, Value_of_Column));
    };

    return All_Text_Labels;
};

function Create_Link_for_Text(Column_Name: string, Value_of_Column: any)
{
    console.log("🚀 ~ file: text_in_tooltip.tsx:29 ~ Column_Name:", Column_Name);
    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Span_Style =    { 
                            color: "blue",
                            display: "flex",
                            alignItems: "center",
                            marginLeft: "10px"
                        };

    if (Column_Name == "Hash") 
    {
        //Note target="_blank" rel="noopener noreferrer" means open in a new tab
        let Etherscan_Link = `https://etherscan.io/tx/${Value_of_Column}`
        return <Link key={ Formatted_Text } to={ Etherscan_Link } style={ Span_Style } 
                    target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
    }
    else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
    {
        let Etherscan_Link = `https://etherscan.io/address/${Value_of_Column}`
        return <Link key={ Formatted_Text } to={ Etherscan_Link } style={ Span_Style } 
                    target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
    }
    else
    {
        return <span key={ Formatted_Text } style={ Span_Style }>{ Formatted_Text }</span>;
    }
}
