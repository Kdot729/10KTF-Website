interface Deconstruct_X_Tick_Parameters 
{
    X_Tick_Value: string;
    Starting_Tick_Position: number;
    Ending_Tick_Position: number;
};

export let X_Tick = ({X_Tick_Value, Starting_Tick_Position, Ending_Tick_Position}: Deconstruct_X_Tick_Parameters): JSX.Element =>
{
    // if (Type == "transactions")
    // {
    //     let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Ending_Tick_Position}) rotate(-45)`;
    //     let Shorten_Address = X_Tick_Value.substring(0, 5);   
    //     return <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>;
    // }
    return  (
            <>
                <line y1= {Starting_Tick_Position} y2={Ending_Tick_Position} 
                    stroke={"#4A4A4A"} strokeWidth={"1"}/>
                <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Ending_Tick_Position }>{ X_Tick_Value }</text>
            </>
            );

};