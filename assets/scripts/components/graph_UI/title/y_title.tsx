export function Y_Title(Group_Selection: any, Height: number)
{
    // Group_Selection
    //                   //Note Add y-axis title
    //                   .append("text")
    //                   .attr("class", "y-axis-title")
    //                   .attr("fill", "black")
    //                   .text("ETH")

    //                   //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
    //                   .attr("transform", `translate(${-(50 / 2)}, ${(Height / 2)}) rotate(-90)`)

    // let Transforming_and_Translating_Y_Axis_Title = `translate(${-(50 / 2)}px, ${innerHeight / 2}px) rotate(-90)`
    let Translate_and_Rotate_Y_Axis_Title = `translate(${-(50 / 2)},${innerHeight /2}) rotate(-90)`



    return(
            <text className={"y-axis-title"} transform={Translate_and_Rotate_Y_Axis_Title}>ETH</text>
    )
}