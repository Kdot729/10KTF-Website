interface Deconstruct_X_Tick_Parameters 
{
    Type: string;
    X_Tick_Value: string;
    Ending_Tick_Position: number;
};

let X_Tick = ({Type, X_Tick_Value, Ending_Tick_Position}: Deconstruct_X_Tick_Parameters): JSX.Element =>
{
    if (Type == "transactions")
    {
        let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Ending_Tick_Position}) rotate(-45)`;
        let Shorten_Address = X_Tick_Value.substring(0, 5);   
        return <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>;
    }
        else if (Type == "volume")
    {
        return <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Ending_Tick_Position } >{ X_Tick_Value }</text>;
    };
};