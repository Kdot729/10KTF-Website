import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Non_Keccak256_Span } from "./non_keccak256_span";

export function Non_Keccak256()
{
    let Grid_Attributes =   {
                                display: "grid",
                                gridAutoRows: "1 / span 1",
                                gridColumn: "1 / span 1",
                                gridTemplateColumns: "60px 190px"
                            } as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Background_Color_and_Grid_Attributes =  {   
                                                    ...Background_Color,  
                                                    ...Grid_Attributes, 
                                                    border: "2px solid #20036D",
                                                } as CSSProperties;

    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    return  (
            <div id={ Div_ID } style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Render_Children>
                        <Non_Keccak256_Span />
                    </Render_Children>
            </div>
            );
};

