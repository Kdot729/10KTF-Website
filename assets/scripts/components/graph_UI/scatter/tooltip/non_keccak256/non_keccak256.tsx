import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Span_of_Text } from "../text/span_of_text";

export function Non_Keccak256(): JSX.Element
{
    let Template_Columns =  {
                                gridTemplateColumns: "55px 215px"
                            } as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    return  (
            <div id={ Div_ID } className="row-grid" style={ Template_Columns }>
                    <Render_Children>
                        <Span_of_Text />
                    </Render_Children>
            </div>
            );
};

