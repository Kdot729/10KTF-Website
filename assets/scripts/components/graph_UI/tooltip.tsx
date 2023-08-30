export function Tooltip(properties: any)
{    
    let { coordinate, info } = properties;

    let Translating_Text = {transform: `translate(${coordinate.X_Coordinate + 15}px, ${coordinate.Y_Coordinate - 30}px)`};
    let Translating_Rectangle_Element = `translate(${coordinate.X_Coordinate + 10}, ${coordinate.Y_Coordinate - 50})`
    let All_Styles = { ...Translating_Text };
    
    let Rect = <rect transform={ Translating_Rectangle_Element } opacity={ 0.4 }
                    width={ 500 } height={ 100}>
                </rect>;
    let Testing_Div = <text style={ All_Styles } color={"white"}>{ info.ETH }</text>

    let Conditional = <>
                        {Rect }
                        {Testing_Div}
                        </>
    return Conditional
};