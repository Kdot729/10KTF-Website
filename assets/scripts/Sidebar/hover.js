import * as $ from "jquery";
function hovering_over_sidebar(this_object)
{

    //Note Call change_href_value function, passing functions in because both those functions return a variable
    // change_href_value(get_sidebar_elements_id(this_object), get_item_text(this_object))

}

function get_item_text(this_object)
{
    //Note Get the child elements of "this_object". Select only the "1st index child" which is the "span" that has the text
    let hovered_item = this_object.children().get(1)

    //Note Get the text of the "hovered item". Lowercase the text
    let hovered_item_text = $(`#${hovered_item.id}`).text().toLowerCase()

    return hovered_item_text
}

function get_sidebar_elements_id(this_object)
{
    //Note Get the parent elements of "this". Select the "2nd index parent" which is the "main grid"
    let main_grid = this_object.parents().get(2)

    //Note Find all the "anchor tags" under the main grid. Then get the "anchor tags" ids
    let a_tags_id = $.map($(`#${main_grid.id} a`), a_tag_id => a_tag_id.id);

    return a_tags_id
}

function change_href_value(a_tags_id, hovered_item_text)
{
    for(let i=0; i < a_tags_id.length; i++)
    {
        let href_value = $(`#${a_tags_id[i]}`).attr('href')

        //Note Get the last index of the "href value" based off the last "/"
        let last_index = href_value.lastIndexOf("/");

        //Note Use the "last_index" to get rid of the last word
        let slice_href_value = href_value.substring(0, last_index);

        //Note Create the new "href value"
        let modified_href_value = `${slice_href_value}/${hovered_item_text}`

        //Note Modify the links to have the "hovered item" apart of "href value"
        $(`#${a_tags_id[i]}`).attr('href', modified_href_value)
    }
}

export {hovering_over_sidebar}