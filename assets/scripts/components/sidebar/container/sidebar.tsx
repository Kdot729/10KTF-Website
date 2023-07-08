import { Selector_for_ClassName } from "../../redux/selector"

export default function Sidebar_Container(properties: any)
{

    let Grid_Type = Selector_for_ClassName()
    let ClassName = `${Grid_Type}-sidebar`

    return(
        <div id="sidebar" className={ClassName}>
            {properties.children}
        </div>

    )


}