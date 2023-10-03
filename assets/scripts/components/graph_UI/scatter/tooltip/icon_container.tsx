import { CSSProperties } from "react"
export function Icon_Container(properties: any)
{
    console.table(properties.position)
    // console.log()

    let CSS_of_Div =    {
                            transform: `translate(0px, -50px)`,
                            display: "grid",
                            gridColumn: "1 / span 1",
                            gridTemplateColumns: "repeat(4, 30px)",
                            gridRow: "1 / span 1",
                            gridTemplateRows: "repeat(2, 30px)",
                            position: "absolute",
                            left: "269px",
                            top: "90px",
                            width: "120px",
                            height: "60px",
                            backgroundColor: "blue",
                            overflow: "visible"
                        } as CSSProperties;


    // let Grid_CSS = {
    //     display: "grid",
    //     gridColumn: "1 / span 1",
    //     gridTemplateColumns: "repeat(4, 30px)",
    //     gridRow: "1 / span 1",
    //     gridTemplateRows: "repeat(2, 30px)",
    // }
    return <div style={CSS_of_Div}>
            {/* <div style={Grid_CSS}></div> */}
    </div>
}