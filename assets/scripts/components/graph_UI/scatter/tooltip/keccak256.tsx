import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { Display_Grid_with_Auto_Rows, Specifing_Columns_and_Templates_Columns } from "../../../../type_annotations/tooltip/tooltip";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Emtpy_Dictionary } from "../../../sidebar/nft_images/images_generator";
import { Testing_Span } from "./testing_span";
import { Render_Children } from "./children";

export function Keccak256()
{
    let Grid_Attributes: Display_Grid_with_Auto_Rows =  {
        display: "grid",
        gridAutoRows: `30px`,
    };

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Column_Grid_Attributes = Assign_Amounts_of_Columns(Column_Name);

    let Background_Color_and_Grid_Attributes: CSSProperties =   {   
                                                                    ...Background_Color,  
                                                                    ...Grid_Attributes, 
                                                                    ...Column_Grid_Attributes,
                                                                    border: "2px solid #20036D"
                                                                };

    return  (
        <div id="row-of-data" style={ Background_Color_and_Grid_Attributes } 
            onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                <Render_Children>
                    <Testing_Span />
                    {/* <Text_Info_in_Span /> */}
                    {/* <External_Website_Icons /> */}
                </Render_Children>
        </div>
        );
};


function Assign_Amounts_of_Columns(Column_Name: Scatter_Columns_Names): Specifing_Columns_and_Templates_Columns
{
    var Column_Grid_Attributes: Emtpy_Dictionary = {};

    switch (Column_Name)
    {
        case "Seller":
        case "Buyer":
            Column_Grid_Attributes.gridColumn = `1 / span 9`;
            Column_Grid_Attributes.gridTemplateColumns = "100px 290px repeat(7, 30px)";
            break;
        case "Hash":
            Column_Grid_Attributes.gridColumn = `1 / span 3`;
            Column_Grid_Attributes.gridTemplateColumns = "100px 470px 30px";
            break;
        default:
            break;
    };

    return Column_Grid_Attributes as Specifing_Columns_and_Templates_Columns;
}