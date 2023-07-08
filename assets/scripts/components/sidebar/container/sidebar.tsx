import { Selector_for_ClassName } from "../../redux/selector"

export default function Sidebar_Container(properties: any)
{

    return(
        <div id="sidebar" className={`${Selector_for_ClassName()}-sidebar`}>
            {properties.children}
        </div>

    )


}