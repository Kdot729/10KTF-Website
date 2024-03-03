import { X_Tick_Alias } from "../../../../type_aliases/graph/axis";

export type Deconstruct_X_Tick_Alias = { X_Tick_Value: X_Tick_Alias };

export let Create_X_Tick = ({X_Tick_Value}: Deconstruct_X_Tick_Alias): JSX.Element =>
{
    console.log(X_Tick_Value)
    let Ending_Tick_Position = innerHeight - 105;
    let Starting_Tick_Position = Ending_Tick_Position - 11;

    //Note Taking the substring so we don't have to make a condition for the transactions graph
    //Note This doesn't affect the volume graph because it has exactly 8 characters
    X_Tick_Value = X_Tick_Value ? X_Tick_Value.substring(0, 8) : "";

    return  (
            <>
                <line y1= {Starting_Tick_Position} y2={Ending_Tick_Position} 
                    stroke={"#4A4A4A"} strokeWidth={"1"}/>
                <text style={{ textAnchor: 'middle' }} dy=".71em" y={Ending_Tick_Position}>{ X_Tick_Value }</text>
            </>
            );
};