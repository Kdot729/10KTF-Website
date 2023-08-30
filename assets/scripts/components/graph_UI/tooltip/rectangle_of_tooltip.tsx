//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Rectangle_of_Tooltip(properties: any) 
{    
    let { coordinate, info } = properties;

    let Amount_of_Keys = Object.keys(info).length;

    let Translating_Text = {transform: `translate(${coordinate.X_Coordinate + 15}px, ${coordinate.Y_Coordinate - 30}px)`};
    let Translating_Rectangle_Element = `translate(${coordinate.X_Coordinate + 10}, ${coordinate.Y_Coordinate - 50})`
    let All_Styles = { ...Translating_Text };
    
    let Height_of_Rectangle = Amount_of_Keys * 25;

    let Rectangle_Tooltip = <rect transform={ Translating_Rectangle_Element } opacity={ 0.4 }
                                    width={ 600 } height={ Height_of_Rectangle} />;

    let Text_of_Text = `Hash: ${info.Hash}`;

    let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>
    let Testing_ETH = <text style={ All_Styles } color={"white"}>{ info.ETH }</text>

    let Conditional = <>
                        { Rectangle_Tooltip }
                        { Testing_Address }
                        </>
    return Conditional
};