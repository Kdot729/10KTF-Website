import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";

export function Tooltip_Container(): JSX.Element
{
    let { Month_Year, Day_of_Week, Day_of_Week_Value} = Get_Tooltip_Info() as any;
    console.log("🚀 ~ file: tooltip_container.tsx:6 ~ Month_Year:", Month_Year, Day_of_Week, Day_of_Week_Value);
    
    return <div></div>
}