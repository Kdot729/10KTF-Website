import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector"

export default function Sidebar_Container(properties: any): JSX.Element
{

    let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();
    let ClassName = `${Width_of_Grid}-sidebar`;

    return(
        <div id="sidebar" className={ClassName}>
            {properties.children}
        </div>

    )


}