export function Anchor_Links_Elements(): JSX.Element
{
    return(
        <div className="stockroom-graphs">
            <div className="scatter-layer">
                <span>Scatter</span>
                <div className="graph-links">
                    <a target="_blank">Basic</a>
                </div>
            </div>
            <div className="bar-layer">
                <span>Bar</span>
                <div className="graph-links">
                    <a target="_blank">Volume</a>
                    <a target="_blank">Transactions</a>
                </div>
            </div>
        </div>
        )
}


// import * as $ from "jquery";

// //Important "JQuery" is a "JQuery Object". For example, use type "JQuery" for $('.collapsed-misc-grid')
// function Hovering_Over_Sidebar(Div_Element_of_Sidebar: JQuery): void
// {
//     //Note Passing functions as arguments because both those functions return a variable
//     Change_Href_Value(Retrieve_Anchor_Tag_Element(Div_Element_of_Sidebar), Retrieve_Item_Text(Div_Element_of_Sidebar));

// }

// function Retrieve_Item_Text(Div_Element_of_Sidebar: JQuery): string
// {

//     //Note Get the child elements of "Div_Element_of_Sidebar". Select only the "1st index child" which is the "span" that has the text
//     let Hovered_Item_Element: HTMLSpanElement = Div_Element_of_Sidebar.children().get(1)

//     //Note Get the text of the "hovered item". Lowercase the text
//     let Hovered_Item_Text: string = $(`#${Hovered_Item_Element.id}`).text().toLowerCase()

//     return Hovered_Item_Text
// }

// function Retrieve_Anchor_Tag_Element(Div_Element_of_Sidebar: JQuery): HTMLAnchorElement[]
// {
    
//     //Note Get the parent elements of "this". Select the "2nd index parent" which is the "main grid"
//     let Highest_Div_Element_of_Stockroom_Item = Div_Element_of_Sidebar.parents().get(2) as HTMLDivElement

//     //Note Find all the "anchor tags" under the main grid. Then get the "anchor tags" href
//     let Anchor_Elements = $.map($(`#${Highest_Div_Element_of_Stockroom_Item.id} a`), Anchor_Element => Anchor_Element) as HTMLAnchorElement[];

//     return Anchor_Elements
// }

// function Change_Href_Value(Anchor_Elements: HTMLAnchorElement[], Hovered_Item_Text: string): void
// {

//     //Important Everytime a new url is added, you need to add it to the array
//     let Url_Array: string[] = ["/graph/scatter/basic/", "/graph/bar/volume/", "/graph/bar/transactions/", "/graph/heatmap/heatmap/"]

//     for(let i=0; i < Anchor_Elements.length; i++)
//     {   
//         let New_Href_Link = `${Url_Array[i]}${Hovered_Item_Text}`
        
//         //Note Change the "href" to the "New_Href_Link"
//         $(Anchor_Elements[i]).attr("href", New_Href_Link)
//     }
// }

// export {Hovering_Over_Sidebar}