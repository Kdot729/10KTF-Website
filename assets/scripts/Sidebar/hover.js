import * as $ from "jquery";
function hovering_over_sidebar(this_object)
{

    get_item_text(this_object);
    get_sidebar_elements_href(this_object, get_item_text(this_object));
    //Note Call change_href_value function, passing functions in because both those functions return a variable
    change_href_value(get_sidebar_elements_href(this_object), get_item_text(this_object));

}

function get_item_text(this_object)
{
    //Note Get the child elements of "this_object". Select only the "1st index child" which is the "span" that has the text
    let hovered_item = this_object.children().get(1)

    //Note Get the text of the "hovered item". Lowercase the text
    let hovered_item_text = $(`#${hovered_item.id}`).text().toLowerCase()
    // console.log("hovered text ",hovered_item_text)
    return hovered_item_text
}

function get_sidebar_elements_href(this_object, hovered_item_text)
{
    
    //Note Get the parent elements of "this". Select the "2nd index parent" which is the "main grid"
    let main_grid = this_object.parents().get(2)
    // console.log(`main grid ${main_grid.id}`)
    let counter = 0;
    //Note Find all the "anchor tags" under the main grid. Then get the "anchor tags" href
    let a_tags_href = $.map($(`#${main_grid.id} a`), a_tag => a_tag);
    return a_tags_href
}

function change_href_value(a_tags_href, hovered_item_text)
{

    //TODO find a way to get he id of the "anchor" and the change the "href"
    // let a_tags_id = $.map($(`#${main_grid.id} a`), a_tag => a_tag.id);
    let Url_Dictionary = ["/graph/scatter/basic/", "/graph/bar/volume/", "/graph/bar/count/"]
    // console.log(a_tags_href)
    for(let i=0; i < a_tags_href.length; i++)
    {   

        let new_href = `${Url_Dictionary[i]}${hovered_item_text}`
        
        $(a_tags_href[i]).attr("href", new_href)
        console.log($(a_tags_href[i]).attr("href", new_href))

        // //Note Modify the links to have the "hovered item" apart of "href value"
        // $(`#${a_tags_id[i]}`).attr('href', new_href)
    }
}

export {hovering_over_sidebar}