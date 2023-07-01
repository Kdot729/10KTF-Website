import Vertical_Sidebar from "../vertical_sidebar";
import Stockroom_Header from "../stockroom_header";

export function Stockroom_Grid(properties: any)
{

    let Last_Stockroom_Item = properties.stockroom_items.slice(-1)[0]

    
    return(
        <>
        <Vertical_Sidebar stockroom_item={Last_Stockroom_Item} word_for_span={properties.word_for_span} />
        <Stockroom_Header stockroom_items={properties.stockroom_items} />
        </>
        )
}