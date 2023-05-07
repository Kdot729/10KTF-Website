function Trigger_Sidebar() 
{
  if ($("#arrow").hasClass("fa-solid fa-angles-right"))
  {
    Swap_Arrow_Icon_Direction("right", "left")
    Expand_or_Collapse_Stockroom_Grid("collapsed", "expanded")
    Expand_or_Collapse_Everything_Else("collapsed", "expanded")
  }
  else if ($("#arrow").hasClass("fa-solid fa-angles-left"))
  {
    Swap_Arrow_Icon_Direction("left", "right")
    Expand_or_Collapse_Stockroom_Grid("expanded", "collapsed")
    Expand_or_Collapse_Everything_Else("expanded", "collapsed")
  }

  //Note Show all the text for the stockroom images
  $("span[class~='stockroom-text']").css("display","");
}

function Expand_or_Collapse_Stockroom_Grid(old_width, new_width)
{

  //Note Get a list of all the stockroom grid id's
  let stockroom_grid_id = $.map($("div[id$='grid']"), grid_id => grid_id.id);
  
  //Note Loop through all the "div's" with "grid" and change their classes with the corresponding "grids"
  for(let i=0; i < stockroom_grid_id.length; i++)
  {
  $(`#${stockroom_grid_id[i]}`).removeClass(`${old_width}-${stockroom_grid_id[i]}`)
  $(`#${stockroom_grid_id[i]}`).addClass(`${new_width}-${stockroom_grid_id[i]}`)
  }

  //Note Change the class of "stockroom" to the "new width of sidebar"
  $(`.${old_width}-stockroom`).attr("class", `${new_width}-stockroom`)
}

function Expand_or_Collapse_Everything_Else(old_width, new_width)
{
  //Note List of ID's of elements that we need to swap the class
  let ID_list = ["arrow-header", "sidebar", "sidebar-background"]
  
  //Note Change the width of the element with that "id"
  for(let i=0; i < ID_list.length; i++)
  {
    //Note Remove the element's class
    let Element_Class_Name = $(`#${ID_list[i]}`).attr("class")
    $(`#${ID_list[i]}`).removeClass(`${Element_Class_Name}`)
  
    //Note Change the element's class
    let New_Class = Element_Class_Name.replace(old_width, new_width)
    $(`#${ID_list[i]}`).addClass(`${New_Class}`)
  }
}


function Swap_Arrow_Icon_Direction(old_arrow_direction, new_arrow_direction)
{
    //Note Replace the "old arrow direction" with the "new arrow direction"
    $("#arrow").removeClass(`fa-solid fa-angles-${old_arrow_direction}`)
    $("#arrow").addClass(`fa-solid fa-angles-${new_arrow_direction}`)
}

export {Trigger_Sidebar}