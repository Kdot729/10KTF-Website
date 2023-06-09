import * as $ from "jquery";

abstract class Trigger_Sidebar_2
{
    abstract Arrow_Direction: string;
    abstract Old_Element_Class_Name: string;
    abstract New_Element_Class_Name: string;

    public static Check_Arrow_Class(): Object
    {
        
        //Note Call the object that has the opposite meaning of the arrow direction
        if ($("#arrow").hasClass("fa-angles-right"))
        {
            return new Collapse_Sidebar()
        }
        else if ($("#arrow").hasClass("fa-angles-left"))
        {
            return new Expand_Sidebar()
        }
    }

    public Change_Stockroom_Grid_Width(): void
    {
        //Note Get a list of all the stockroom grid id's
        let Stockroom_Grids_ID: string[] = $.map($("div[id$='grid']"), (Grid_ID: HTMLDivElement) => Grid_ID.id);

        //Note Loop through all the "div's" with "grid" and change their classes with the corresponding "grids"
        for(let i=0; i < Stockroom_Grids_ID.length; i++)
        {
            $(`#${Stockroom_Grids_ID[i]}`).removeClass(`${this["Old_Element_Class_Name"]}-${Stockroom_Grids_ID[i]}`);
            $(`#${Stockroom_Grids_ID[i]}`).addClass(`${this["New_Element_Class_Name"]}-${Stockroom_Grids_ID[i]}`);
        }

        //Note Change the class of "stockroom" to the "new width of sidebar"
        $(`.${this["Old_Element_Class_Name"]}-stockroom`).attr("class", `${this["New_Element_Class_Name"]}-stockroom`);
    }

    public Display_Text_for_Span_Elements()
    {
          //Note Show all the text for the stockroom images
        $("span[class~='stockroom-text']").css("display","");
    }

    Swap_Arrow_Icon_Direction(): void
    {
        //Note Change the direction of the arrow
        //Note Make sure when you're replacing the "i" tag. The id is still "arrow"
        $('#arrow').replaceWith(`<i id="arrow" class="fas fa-angles-${this["Arrow_Direction"]} arrow-sizing"></i>`);
    }
}

class Expand_Sidebar extends Trigger_Sidebar_2
{
    Arrow_Direction: string = "right";
    Old_Element_Class_Name: string = "expanded";
    New_Element_Class_Name: string = "collapsed";
}

class Collapse_Sidebar extends Trigger_Sidebar_2
{
    Arrow_Direction: string = "left";
    Old_Element_Class_Name: string = "collapsed";
    New_Element_Class_Name: string = "expanded";
}


function Trigger_Sidebar() 
{
  if ($("#arrow").hasClass("fa-angles-right"))
  {
    Swap_Arrow_Icon_Direction("left");
    Expand_or_Collapse_Stockroom_Grid("collapsed", "expanded");
    Expand_or_Collapse_Everything_Else("collapsed", "expanded");
  }
  else if ($("#arrow").hasClass("fa-angles-left"))
  {
    Swap_Arrow_Icon_Direction("right");
    Expand_or_Collapse_Stockroom_Grid("expanded", "collapsed");
    Expand_or_Collapse_Everything_Else("expanded", "collapsed");
  }

  //Note Show all the text for the stockroom images
  $("span[class~='stockroom-text']").css("display","");

}

function Expand_or_Collapse_Stockroom_Grid(Old_Element_Class_Name: string, New_Element_Class_Name: string): void
{

  //Note Get a list of all the stockroom grid id's
  let Stockroom_Grids_ID: string[] = $.map($("div[id$='grid']"), (Grid_ID: HTMLDivElement) => Grid_ID.id);

  //Note Loop through all the "div's" with "grid" and change their classes with the corresponding "grids"
  for(let i=0; i < Stockroom_Grids_ID.length; i++)
  {
  $(`#${Stockroom_Grids_ID[i]}`).removeClass(`${Old_Element_Class_Name}-${Stockroom_Grids_ID[i]}`);
  $(`#${Stockroom_Grids_ID[i]}`).addClass(`${New_Element_Class_Name}-${Stockroom_Grids_ID[i]}`);
  }

  //Note Change the class of "stockroom" to the "new width of sidebar"
  $(`.${Old_Element_Class_Name}-stockroom`).attr("class", `${New_Element_Class_Name}-stockroom`);
}

function Expand_or_Collapse_Everything_Else(Old_Element_Class_Name: string, New_Element_Class_Name: string): void
{
  //Note List of ID's of elements that we need to swap the class
  let ID_list: string[] = ["arrow-header", "sidebar", "sidebar-background"];
  
  //Note Change the width of the element with that "id"
  for(let i=0; i < ID_list.length; i++)
  {
    //Note Remove the element's class
    let Element_Class_Name = $(`#${ID_list[i]}`).attr("class");
    $(`#${ID_list[i]}`).removeClass(`${Element_Class_Name}`);
  
    //Note Change the element's class
    let New_Class = Element_Class_Name.replace(Old_Element_Class_Name, New_Element_Class_Name)
    $(`#${ID_list[i]}`).addClass(`${New_Class}`);
  }
}


function Swap_Arrow_Icon_Direction(New_Arrow_Direction: string): void
{
  //Note Change the direction of the arrow
  //Note Make sure when you're replacing the "i" tag. The id is still "arrow"
  $('#arrow').replaceWith(`<i id="arrow" class="fas fa-angles-${New_Arrow_Direction} arrow-sizing"></i>`);
}

export {Trigger_Sidebar}