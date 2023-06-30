import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export function Stockroom_Grid(properties: any)
{
    console.table(properties)
    let Last_Stockroom_Item = properties.stockroom_items.slice(-1)[0]
    return(
        <>
        <Vertical_Part stockroom_item={Last_Stockroom_Item} text_for_span="Tool" />
        <Stockroom_Header stockroom_items={properties.stockroom_items} />
        </>
        )
}