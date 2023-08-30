
export function Text_in_Tooltip(properties: any)
{
    let { info } = properties;

    let Translating_Rectangle_Element = `translate(${coordinate.X_Coordinate + 10}, ${coordinate.Y_Coordinate - 50})`
    let All_Styles = { ...Translating_Text };

    let Text_of_Text = `Hash: ${info.Hash}`;

    let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>
    let Testing_ETH = <text style={ All_Styles } color={"white"}>{ info.ETH }</text>
    return
}