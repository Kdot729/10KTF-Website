import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Link } from "react-router-dom";
import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";

export function Text_in_Tooltip()
{
    let { Data_Row } = Get_Tooltip_Info();

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {
        let Row_of_Hovering_Info = Create_Link_for_Text(Column_Name, Value_of_Column);
        All_Text_Labels.push(Row_of_Hovering_Info);
    };

    return All_Text_Labels;
};

function Create_Link_for_Text(Column_Name: string, Value_of_Column: any): JSX.Element
{
    //TODO Need to fix useBackground_Color so it accepts the default color and the color to chnage to
    let [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("rgb(218, 230, 221)");

    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Info_Style: CSSProperties =     { 
                                            color: "blue",
                                            display: "flex",
                                            alignItems: "center",
                                            marginLeft: "20px",
                                            marginTop: "5px",
                                            textDecoration: 'none'
                                        };

    // if (Column_Name == "Hash") 
    // {
    //     //Note target="_blank" rel="noopener noreferrer" means open in a new tab
    //     let Etherscan_Link = `https://etherscan.io/tx/${Value_of_Column}`;
    //     return  (
    //             <div style={ {...Background_Color} } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
    //                 <Link key={ Formatted_Text } to={ Etherscan_Link } style={ {...Info_Style, ...Background_Color} } 
    //                     onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
    //                     target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
    //             </div>
    //             );
    // }
    // else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
    // {
    //     let Etherscan_Link = `https://etherscan.io/address/${Value_of_Column}`;
    //     return  (
    //             <div style={ {...Background_Color} } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
    //             <Link key={ Formatted_Text } to={ Etherscan_Link } style={ {...Info_Style, ...Background_Color} } 
    //                 onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
    //                 target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
    //             </div>
    //             );
    // }
    // else
    // {
    //     return  (
    //             <div style={ {...Background_Color} } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
    //                 <span key={ Formatted_Text } style={ {...Info_Style} }>{ Formatted_Text }</span>
    //             </div>
    //             );
    // }

    switch (Column_Name)
    {
        case "Seller":
        case "Hash":
        case "Buyer":
            let Base_Etherscan_Url = "https://etherscan.io";
            var Seconrd_Parameter_in_Url;
            if (Column_Name == "Hash")
            {
                Seconrd_Parameter_in_Url = "tx"
            }
            else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
            {
                Seconrd_Parameter_in_Url = "address"
            }
            let Final_Etherscran_Url = `${Base_Etherscan_Url}/${Seconrd_Parameter_in_Url}/${Value_of_Column}`
            return  (
                <div style={ {...Background_Color} } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                <Link key={ Formatted_Text } to={ Final_Etherscran_Url } style={ {...Info_Style, ...Background_Color} } 
                    onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
                    target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
                </div>
                );
        case "Date":
        case "ETH":
            return  (
                <div style={ {...Background_Color} } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <span key={ Formatted_Text } style={ {...Info_Style} }>{ Formatted_Text }</span>
                </div>
                );
    };

};