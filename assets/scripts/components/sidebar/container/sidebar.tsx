import { Class_Name } from "../../redux/selector"

export default function Sidebar_Container(properties: any)
{

    return(
        <div id="sidebar" className={`${Class_Name}-sidebar`}>
            {properties.children}
        </div>

    )


}