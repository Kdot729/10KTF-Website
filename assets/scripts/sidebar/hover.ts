import * as $ from "jquery";
function Hovering_Over_Sidebar(this_object: any): void
{

    //Note Call Change_Href_Value function, passing functions in because both those functions return a variable
    Change_Href_Value(Retrieve_Anchor_Tag_Element(this_object), Retrieve_Item_Text(this_object));

}

function Retrieve_Item_Text(this_object: any): string
{
    //Note Get the child elements of "this_object". Select only the "1st index child" which is the "span" that has the text
    let hovered_item = this_object.children().get(1)
    console.log(hovered_item)
    //Note Get the text of the "hovered item". Lowercase the text
    let hovered_item_text = $(`#${hovered_item.id}`).text().toLowerCase()

    return hovered_item_text
}

function Retrieve_Anchor_Tag_Element(this_object: any): HTMLAnchorElement[]
{
    
    //Note Get the parent elements of "this". Select the "2nd index parent" which is the "main grid"
    let main_grid = this_object.parents().get(2) as HTMLElement
    
    console.log(this_object)
    //Note Find all the "anchor tags" under the main grid. Then get the "anchor tags" href
    let a_tags_href = $.map($(`#${main_grid.id} a`), a_tag => a_tag) as HTMLAnchorElement[];

    // console.log(a_tags_href)
    return a_tags_href
}

function Change_Href_Value(a_tags_href, hovered_item_text: string)
{

    //Note Everytime a new url is added, you to add it to the array
    let Url_Array = ["/graph/scatter/basic/", "/graph/bar/volume/", "/graph/bar/count/"]

    for(let i=0; i < a_tags_href.length; i++)
    {   
        let new_href = `${Url_Array[i]}${hovered_item_text}`
        
        //Note Change the "href" to the "new_href"
        $(a_tags_href[i]).attr("href", new_href)
    }
}

export {Hovering_Over_Sidebar}