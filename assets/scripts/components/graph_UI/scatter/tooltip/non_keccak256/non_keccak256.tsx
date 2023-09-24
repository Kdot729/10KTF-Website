import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Display_Grid_with_Auto_Rows, Specifing_Columns_and_Templates_Columns } from "../../../../../type_annotations/tooltip/tooltip";
import { Scatter_Columns_Names } from "../../../../../type_annotations/graph/scatter";
import { Emtpy_Dictionary } from "../../../../sidebar/nft_images/images_generator";
import { Span_Combined_Row } from "../../span_of_text/span_combined_row";
import { Render_Children } from "../children";

export function Non_Keccak256()
{
    let Grid_Attributes: CSSProperties =  {
        display: "grid",
        // gridColumn: "1 / span 2",
        // gridColumn: "span 1",
        gridAutoColumns: "300px",
        // gridAutoRows: "30px",
        gridRow: "4 / span 1",
        // gridTemplateRows: "30px",
    };

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Background_Color_and_Grid_Attributes: CSSProperties =   {   
                                                                    ...Background_Color,  
                                                                    ...Grid_Attributes, 
                                                                    border: "2px solid #20036D"
                                                                };

    let Div_ID = `${Column_Name}-row`
    return  (
        <div id={ Div_ID } style={ Background_Color_and_Grid_Attributes } 
            onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                <span></span>
                <span></span>
                {/* <Render_Children> */}
                    {/* <Span_Combined_Row /> */}
                    {/* <Text_Info_in_Span /> */}
                {/* </Render_Children> */}
        </div>
        );
};

function Assign_Position_in_Grid()
{
    let { Column_Name } = Get_Hover_Context();

    switch(Column_Name)
    {
        case "Date":
            return {
                display: "grid",
                // gridColumn: "1 / span 2",
                // gridTemplateColumns: "300px 300px",
                // gridRow: "4 / span 1",
                // gridTemplateRows: "30px",
            } as CSSProperties;
            break;
        case "ETH":

    }
};
