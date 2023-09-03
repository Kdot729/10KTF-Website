import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Create_Link_for_Text } from "./text";
import { CSSProperties } from "react";
export function Div_of_Text(properties: any)
{
    let Div_of_Text_Style: CSSProperties =  {
                                                display: "grid",
                                                // gridColumn: `1 / span 2`,
                                                gridAutoRows: `1 / span 1`,
                                                // gridTemplateColumns: "570px 30px"
                                            };
    let { Column_Name, Value_of_Column } = properties;
    
    //TODO Need to fix useBackground_Color so it accepts the default color and the color to chnage to
    let [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("green");

    switch (Column_Name)
    {
        case "Seller":
        case "Buyer":
            Div_of_Text_Style.gridColumn = `1 / span 2`;
            Div_of_Text_Style.gridTemplateColumns = "510px repeat(3, 30px)";
            break;
        case "Hash":
            Div_of_Text_Style.gridColumn = `1 / span 4`;
            Div_of_Text_Style.gridTemplateColumns = "570px 30px";
            break;
        case "Date":
        case "ETH":
            Div_of_Text_Style.gridColumn = `1 / span 1`;
            Div_of_Text_Style.gridTemplateColumns = "600px";
            break;
    };

    let All_Style = { ...Background_Color,  ...Div_of_Text_Style};

    return  (
            <div id="Div-of-Text" style={ All_Style } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                <Create_Link_for_Text Column_Name={ Column_Name } Value_of_Column={ Value_of_Column }/>
            </div>
            );
};