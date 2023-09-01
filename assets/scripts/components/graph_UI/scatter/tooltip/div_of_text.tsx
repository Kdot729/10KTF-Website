import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Create_Link_for_Text } from "./text";
export function Div_of_Text(properties: any)
{

    let { Column_Name, Value_of_Column } = properties;
    //TODO Need to fix useBackground_Color so it accepts the default color and the color to chnage to
    let [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("green");

    return  (
            <div style={ Background_Color } onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                <Create_Link_for_Text Column_Name={ Column_Name } Value_of_Column={ Value_of_Column }/>
            </div>
            );
};