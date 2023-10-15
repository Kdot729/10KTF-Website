import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Span_of_Text } from "../text/span_of_text";

export function Non_Keccak256(): JSX.Element
{
    let Grid_Attributes =   {
                                gridTemplateColumns: "55px 215px"
                            } as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    let Background_Color_and_Grid_Attributes =  {   
                                                    ...Grid_Attributes
                                                } as CSSProperties;

    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    return  (
            <div id={ Div_ID } className="row-grid" style={ Background_Color_and_Grid_Attributes }>
                    <Render_Children>
                        <Span_of_Text />
                    </Render_Children>
            </div>
            );
};

