import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Span_of_Text } from "../text/span_of_text";
import { Icon_Container } from "../icon_container";
import { External_Website_Icons } from "../icons_for_text/keccak256_icons/external_website_icons";

// export function Keccak256(): JSX.Element
// {

//     let Template_Columns =  {
//                                 gridTemplateColumns: "55px 185px 30px"
//                             } as CSSProperties;

//     let { Column_Name } = Get_Hover_Context();

//     let Div_ID = `${Column_Name.toLowerCase()}-row`;

//     return  (
//             <div id={ Div_ID } className="row-grid" style={ Template_Columns }>
//                     <Render_Children>
//                         <Span_of_Text />
//                         { Column_Name == "Hash" ? <External_Website_Icons /> : <Icon_Container /> }
//                     </Render_Children>
//             </div>
//             );
// };

export function Keccak256(): JSX.Element
{

    let Template_Columns =  {} as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    switch (Column_Name)
    {
        case "Date":
        case "ETH":
            Template_Columns.gridTemplateColumns = "55px 215px";
            break;
        case "Hash":
        case "Seller":
        case "Buyer":
            Template_Columns.gridTemplateColumns = "55px 185px 30px";
            break;
    };

    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    return  (
            <div id={ Div_ID } className="row-grid" style={ Template_Columns }>
                    <Render_Children>
                        <Span_of_Text />
                        {
                            Column_Name == "Hash" ? <External_Website_Icons /> : 
                            Column_Name == "Seller" || Column_Name == "Buyer" ? <Icon_Container /> : 
                            null
                        } 
                    </Render_Children>
            </div>
            );
};
