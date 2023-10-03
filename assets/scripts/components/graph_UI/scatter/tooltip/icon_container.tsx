export function Icon_Container(properties: any)
{
    console.table(properties.position)
    // console.log()

    let CSS_of_Div =    {
                            // transform: `translate(${1}px, ${31}px)`,
                            position: "absolute",
                            left: "269px",
                            top: "90px",
                            width: "120px",
                            height: "60px",
                            backgroundColor: "blue",
                            overflow: "visible"
                        }
    return <div style={CSS_of_Div}></div>
}