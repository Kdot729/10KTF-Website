import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";

export function Text_in_Tooltip()
{
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();
    // console.log("🚀 ~ file: text_in_tooltip.tsx:6 ~ Data_Row:", Data_Row);


    // let Translating_Text = {transform: `translate(${X_Coordinate + 15}px, ${Y_Coordinate - 30}px)`};
    // let All_Styles = { ...Translating_Text };

    let Text_of_Text = `Hash: ${Data_Row.Hash}`;

    // let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>;
    // let Testing_ETH = <text style={ All_Styles } color={"white"}>{ Data_Row.ETH }</text>;

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {

        let Span_Style = { color: "blue"}
        let Formatted_Text = `${Column_Name}: ${Value_of_Column}`
        let Text_Element = <span key={ Formatted_Text } style={ Span_Style }>{ Formatted_Text }</span>

    All_Text_Labels.push(Text_Element)
    };
    
    // Data_Row.map((Data: any): any =>
    // {
    //     console.log(Data)
    // });
    return All_Text_Labels;
};

// export function Text_in_Tooltip()
// {
//     let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();
//     console.log("🚀 ~ file: text_in_tooltip.tsx:6 ~ Data_Row:", Data_Row);


//     let Translating_Text = {transform: `translate(${X_Coordinate + 15}px, ${Y_Coordinate - 30}px)`};
//     let All_Styles = { ...Translating_Text };

//     let Text_of_Text = `Hash: ${Data_Row.Hash}`;

//     let Testing_Address = <text style={ All_Styles } color={"white"}>{ Text_of_Text }</text>;
//     let Testing_ETH = <text style={ All_Styles } color={"white"}>{ Data_Row.ETH }</text>;

//     let All_Text_Labels = [];
//     for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
//     {
//         let Formatted_Text = `${Column_Name}: ${Value_of_Column}`
//         let Text_Element = <text style={ All_Styles }>{ Formatted_Text }</text>

//     All_Text_Labels.push(Text_Element)
//     };
    
//     // Data_Row.map((Data: any): any =>
//     // {
//     //     console.log(Data)
//     // });
//     return All_Text_Labels;
// };