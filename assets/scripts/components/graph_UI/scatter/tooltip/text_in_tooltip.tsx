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

// function Create_Link_for_Text(Column_Name: string, Value_of_Column: any): JSX.Element
// {
//     //TODO Need to fix useBackground_Color so it accepts the default color and the color to chnage to
//     let [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("green");

//     let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

//     let Info_Style: CSSProperties =     { 
//                                             color: "blue",
//                                             display: "flex",
//                                             alignItems: "center",
//                                             marginLeft: "10px",
//                                             marginTop: "5px",
//                                             textDecoration: 'none'
//                                         };

//     switch (Column_Name)
//     {
//         case "Seller":
//         case "Hash":
//         case "Buyer":
//             let Base_Etherscan_Url = "https://etherscan.io";
//             var Second_Parameter_in_Url;
//             if (Column_Name == "Hash")
//             {
//                 Second_Parameter_in_Url = "tx"
//             }
//             else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
//             {
//                 Second_Parameter_in_Url = "address"
//             }
//             let Final_Etherscran_Url = `${Base_Etherscan_Url}/${Second_Parameter_in_Url}/${Value_of_Column}`

//             //Note target="_blank" rel="noopener noreferrer" means open in a new tab
//             return  (
//                     <div style={ Background_Color } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
//                     <Link key={ Formatted_Text } to={ Final_Etherscran_Url } style={ Info_Style} 
//                         target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
//                     <button>
//                         <image></image>
//                     </button>
//                     </div>
//                     );
//         case "Date":
//         case "ETH":
//             return  (
//                 <div style={ Background_Color } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
//                     <span key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text }</span>
//                 </div>
//                 );
//     };
// };