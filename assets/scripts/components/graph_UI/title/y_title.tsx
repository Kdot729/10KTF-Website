export function Y_Title(): JSX.Element
{


    //Note It "translate", first. Then, "rotate" 
    let Translate_and_Rotate_Y_Axis_Title = `translate(${-(50 / 2)},${innerHeight /2}) rotate(-90)`



    return(
            <text className={"y-axis-title"} transform={Translate_and_Rotate_Y_Axis_Title}>ETH</text>
    )
}