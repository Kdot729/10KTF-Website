import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";
import { useSelector, useDispatch } from 'react-redux';

export default function Collection1_Grid()
{
    let Class_Name = useSelector(
        (state: any): any => 
        {
            console.log("Testing", state.Change.Class_Name)
            return state.Change.Class_Name
        })

    let Stockroom_Items = ["daypack", "high_tops"]
    let Last_Stockroom_Item = Stockroom_Items.slice(-1)[0]

    return(
            <Parent_of_Grid grid_type="collection1">
                <Vertical_Part stockroom_item={Last_Stockroom_Item} text_for_span="Collection 1" />
                <Stockroom_Header stockroom_items={Stockroom_Items} />
            </Parent_of_Grid>
    )
}