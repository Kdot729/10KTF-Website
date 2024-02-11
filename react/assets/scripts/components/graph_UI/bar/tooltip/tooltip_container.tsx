import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";

export function Bar_Tooltip_Container(): JSX.Element
{
    let { Month_Year, Day_of_Week, Day_of_Week_Value} = Get_Tooltip_Info() as any;

    let Background_Color = { backgroundColor: "red",
    display: "grid",
    gridColumn: "1 / span 1",
    gridRow: "1 / span 3",
    gridTemplateColumns: "75px",
    gridTemplateRows: "repeat(3, 25px)",
    overflow: "visible" } as CSSProperties;
    

    return  (
            <div style={ Background_Color }>
                <span>{Day_of_Week_Value}</span>
            </div>
            )
}