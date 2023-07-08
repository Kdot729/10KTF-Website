import { Selector_for_ClassName } from "../../redux/selector"

export default function Sidebar_Container(properties: any)
{

    let ClassName = Selector_for_ClassName()
    let Full_ClassName = `${ClassName}-sidebar`

    return(
        <div id="sidebar" className={Full_ClassName}>
            {properties.children}
        </div>

    )


}