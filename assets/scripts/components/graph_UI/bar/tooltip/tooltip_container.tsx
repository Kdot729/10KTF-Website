import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";

export function Tooltip_Container(): JSX.Element
{
    let { Month_Year, Day_of_Week, Day_of_Week_Value} = Get_Tooltip_Info() as any;
    console.log("🚀 ~ file: tooltip_container.tsx:6 ~ Month_Year:", Month_Year, Day_of_Week, Day_of_Week_Value);

    let Background_Color = { backgroundColor: "blue",
    display: "grid",
    gridColumn: "1 / span 1",
    gridRow: "1 / span 3",
    gridTemplateColumns: "75px",
    gridTemplateRows: "repeat(3, 25px)",
    overflow: "visible" } as CSSProperties;
    

    return  (
            <div className="tooltip" style={ Background_Color }>
                <span>werwrwe</span>
            </div>
            )
}