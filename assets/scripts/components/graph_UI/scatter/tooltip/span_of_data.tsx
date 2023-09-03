import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { External_Website_Icon } from "./icon/external_website_icon";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
export function Span_of_Data() : JSX.Element
{

    let { Column_Name, Value_of_Column } = Get_Hover_Context();
    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Info_Style: CSSProperties =     { 
                                            color: "blue",
                                            display: "flex",
                                            alignItems: "center",
                                            marginLeft: "10px",
                                            marginTop: "5px",
                                            textDecoration: 'none',
                                            gridColumn: `1 / span 1`,
                                            gridAutoRows: `1 / span 1`,

                                        };
    // switch (Column_Name)
    // {
    //     case "Seller":
    //     case "Hash":
    //     case "Buyer":
    //         let Base_Etherscan_Url = "https://etherscan.io";
    //         var Second_Parameter_in_Url;
    //         if (Column_Name == "Hash")
    //         {
    //             Second_Parameter_in_Url = "tx"
    //         }
    //         else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
    //         {
    //             Second_Parameter_in_Url = "address"
    //         }
    //         let Final_Etherscran_Url = `${Base_Etherscan_Url}/${Second_Parameter_in_Url}/${Value_of_Column}`

    //         //Note target="_blank" rel="noopener noreferrer" means open in a new tab
    //         return  (<>
    //                 <Link key={ Formatted_Text } to={ Final_Etherscran_Url } style={ Info_Style} 
    //                     target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
    //                 <External_Website_Icon />
    //                 </>
    //                 );
    //     case "Date":
    //     case "ETH":
     return     (
                    <>
                    <span key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text }</span>
                    <External_Website_Icon />
                    </>
                );
    };
// };