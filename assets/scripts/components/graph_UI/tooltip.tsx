
export function Tooltip(properties: any)
{    

    let { coordinate, info } = properties;

    let Translating_Div = {transform: `translate(${coordinate.X_Coordinate}px , ${coordinate.Y_Coordinate + 20}px)`};
    let All_Styles = { ...Translating_Div }
    
    
    let Rect = <rect x={ coordinate.X_Coordinate } y={coordinate.Y_Coordinate} opacity={ 0.4 }
                    width={ 100 } height={ 100}>
                </rect>;
    let Testing_Div = <text style={ All_Styles } color={"white"}>fdsfsd</text>

    let Conditional = <>
                        {Rect }
                        {Testing_Div}
                        </>
    return Conditional
};