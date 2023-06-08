import * as $ from "jquery";

//Note Return statement will return a width that is -50 and a height that is -120 from the current dimensions
export function Check_Screen_Size(): Record<string, number>
{
 
    //Note 2133x1200 are dimensions for big monitor
    if (screen.width == 2133)
    {
      
        $(".collapsed-background").css("height", 785);
        return Reposition_SVG_for_Big_Screen()
    }

    //Note 1600x900 are dimensions for small monitor
    else if (screen.width == 1600)
    {
        $(".collapsed-background").css("height", 485);
        return Reposition_SVG_for_Small_Screen()
    }
}

function Reposition_SVG_for_Big_Screen(): Record<string, number>
{
  let ID_of_Sidebar: string = $("#sidebar").attr("class")

  if (ID_of_Sidebar == "collapsed-sidebar")
  { 
    //Note "Left 50" is the default position of the "svg"
    $("svg").css("left", 50)
    return {"Width": 2083, "Height": 1080}
 
  }
  else if (ID_of_Sidebar == "expanded-sidebar")
  {
      //Note "svg" will be moved to left, 150px
      $("svg").css("left", 150)
      //Note Width is 1983 because the difference between 150 and 50 is 100. 2083 minus 100 is 1983
      return {"Width": 1983, "Height": 1080}
  }

}

function Reposition_SVG_for_Small_Screen(): Record<string, number>
{
    let ID_of_Sidebar = $("#sidebar").attr("class")
    
    if (ID_of_Sidebar == "collapsed-sidebar")
    { 
      //Note "Left 50" is the default position of the "svg"
      $("svg").css("left", 50)
      return {"Width": 1550, "Height": 780}
  
    }
    else if (ID_of_Sidebar == "expanded-sidebar")
    {
        //Note "svg" will be moved to left, 150px
        $("svg").css("left", 150)
        //Note Width is 1450 because the difference between 150 and 50 is 100. 1550 minus 100 is 1450
        return {"Width": 1450, "Height": 780}
    }
  }


