import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Display_Grid_with_Auto_Rows, Specifing_Columns_and_Templates_Columns } from "../../../../../type_annotations/tooltip/tooltip";
import { Scatter_Columns_Names } from "../../../../../type_annotations/graph/scatter";
import { Emtpy_Dictionary } from "../../../../sidebar/nft_images/images_generator";
import { Keccak256_Span } from "./keccak256_span";
import { Render_Children } from "../children";

export function Keccak256()
{
    let Grid_Attributes: Display_Grid_with_Auto_Rows =  {
        display: "grid",
        gridAutoRows: "1 / span 1"
    };

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    // let Column_Grid_Attributes = Assign_Amounts_of_Columns(Column_Name);

    let Background_Color_and_Grid_Attributes: CSSProperties =   {   
                                                                    ...Background_Color,  
                                                                    ...Grid_Attributes, 
                                                                    // ...Column_Grid_Attributes,
                                                                    border: "2px solid #20036D"
                                                                };

    let Div_ID = `${Column_Name}-row`
    return  (
        <div id={ Div_ID } style={ Background_Color_and_Grid_Attributes } 
            onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                {/* <Render_Children> */}
                    <Keccak256_Span />
                    {/* <Text_Info_in_Span /> */}
                    {/* <External_Website_Icons /> */}
                {/* </Render_Children> */}
        </div>
        );
};


// function Assign_Amounts_of_Columns(Column_Name: Scatter_Columns_Names): Specifing_Columns_and_Templates_Columns
// {
//     var Column_Grid_Attributes: CSSProperties = {
//                                                     gridColumn:`1 / span 2`,
//                                                     gridTemplateColumns: "65px 125px"
//                                                 };

//     switch (Column_Name)
//     {
//         case "Hash":
//             Column_Grid_Attributes.gridRow = `1 / span 1`;
//             break;
//         case "Seller":
//             Column_Grid_Attributes.gridRow = `2 / span 1`;
//             break;
//         case "Buyer":
//             Column_Grid_Attributes.gridRow = `3 / span 1`;
//             break;
//         default:
//             break;
//     };

//     return Column_Grid_Attributes as Specifing_Columns_and_Templates_Columns;
// }