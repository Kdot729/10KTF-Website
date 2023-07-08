import Arrow_Grid from "./grids/arrow"
import Tool_Grid from "./grids/tool"
import Collection1_Grid from "./grids/collection1"
import Collection2_Grid from "./grids/collection2"
import Collection3_Grid from "./grids/collection3"
import Misc_Grid from "./grids/misc"
import Sidebar_Container from "./container/sidebar"


export default function Sidebar(): JSX.Element
{
    return(
                <Sidebar_Container>
                    <Arrow_Grid />
                    <Tool_Grid />
                    <Collection1_Grid />
                    <Collection2_Grid />
                    <Collection3_Grid />
                    <Misc_Grid />
                </Sidebar_Container>

    );


}


