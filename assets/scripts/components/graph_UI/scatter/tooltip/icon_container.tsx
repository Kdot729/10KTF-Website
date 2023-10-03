import { CSSProperties } from "react"
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { External_Website_Icons } from "./icons_for_text/keccak256_icons/external_website_icons";
export function Icon_Container(properties: any)
{

    let { Column_Name } = Get_Hover_Context();
    console.table(properties.position)
    // console.log()

    let CSS_of_Div =    {
                            // transform: `translate(0px, -30px)`,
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

    switch (Column_Name)
    {
        case "Seller":
            CSS_of_Div.transform = `translate(0px, -30px)`;
            break;
        case "Buyer":
            CSS_of_Div.transform = `translate(0px, 0px)`;
            break;
    }

    // let Grid_CSS = {
    //     display: "grid",
    //     gridColumn: "1 / span 1",
    //     gridTemplateColumns: "repeat(4, 30px)",
    //     gridRow: "1 / span 1",
    //     gridTemplateRows: "repeat(2, 30px)",
    // }
    return  (
            <div style={CSS_of_Div}>
                <External_Website_Icons />
            </div>
            )
}