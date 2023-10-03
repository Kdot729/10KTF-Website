export function Icon_Container(properties: any)
{
    console.table(properties.position)
    // console.log()

    let CSS_of_Div = {transform: `translate(${properties.position.x}, ${properties.position.y})`,
                        width: "400px",
                    height: "400px",
                backgroundColor: "blue",
            overflow: "visible"}
    return <div style={CSS_of_Div}></div>
}