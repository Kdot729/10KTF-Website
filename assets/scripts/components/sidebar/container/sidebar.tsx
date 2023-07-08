import { Selector_for_ClassName } from "../../redux/selector"

export default function Sidebar_Container(properties: any)
{

    let Sizing_of_Grid = Selector_for_ClassName()
    let ClassName = `${Sizing_of_Grid}-sidebar`

    return(
        <div id="sidebar" className={ClassName}>
            {properties.children}
        </div>

    )


}