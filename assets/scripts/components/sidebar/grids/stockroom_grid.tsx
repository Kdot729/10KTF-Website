import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export function Stockroom_Grid(properties: any)
{
    let Last_Stockroom_Item = properties.Stockroom_Items.slice(-1)[0]
    return(
        <>
        <Vertical_Part stockroom_item={Last_Stockroom_Item} text_for_span="Collection 1" />
        <Stockroom_Header stockroom_items={properties.Stockroom_Items} />
        </>
        )
}