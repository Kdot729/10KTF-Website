import { CSSProperties } from "react"

export function Tooltip_Container()
{
    let CSS_Style: CSSProperties =  {
                                        display: "grid",
                                        gridColumn: "1 / span 4",
                                        gridRow: "1 / span 4",
                                        gridTemplateColumns: "repeat(4, 150px)",
                                        gridTemplateRows: "repeat(4, 30px)",
                                        backgroundColor: "orange"
                                    };
    return  (
            <div style={ CSS_Style }></div>
            )
};