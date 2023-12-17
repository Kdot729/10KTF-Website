interface Deconstruct_X_Tick_Parameters 
{
    X_Tick_Value: string;
    Translate_Group_Element: string;
};

export let X_Tick = ({X_Tick_Value, Translate_Group_Element}: Deconstruct_X_Tick_Parameters): JSX.Element =>
{
    let Ending_Tick_Position = innerHeight - 105;
    let Starting_Tick_Position = Ending_Tick_Position - 11;
    // if (Type == "transactions")
    // {
    //     let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Ending_Tick_Position}) rotate(-45)`;
    //     let Shorten_Address = X_Tick_Value.substring(0, 5);   
    //     return <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>;
    // }

    //Note Taking the substring so we don't have to make a condition for the transactions graph
    //Note This doesn't affect the volume graph because it has exactly 8 characters
    X_Tick_Value = X_Tick_Value ? X_Tick_Value.substring(0, 8) : "";

    return  (
            <g className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
                <line y1= {Starting_Tick_Position} y2={Ending_Tick_Position} 
                    stroke={"#4A4A4A"} strokeWidth={"1"}/>
                <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Ending_Tick_Position }>{ X_Tick_Value }</text>
            </g>
            );

};