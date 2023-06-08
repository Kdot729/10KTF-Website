import * as $ from "jquery";

class Monitor_Dimensions
{
    Current_Screen_Width: number = screen.width;
    Change_Height_to: number;
    ID_of_Sidebar: string = $("#sidebar").attr("class");
    private Left_Collapsed_Position: number = 50;
    private Left_Expanded_Position: number = 150;


    Change_Left_Position_of_Graph()
    {
        if (this["ID_of_Sidebar"] == "collapsed-sidebar")
        {
        //Note "Left 50" is the default position of the "svg"
        $("svg").css("left", this["Left_Collapsed_Position"])
        }

        else if (this["ID_of_Sidebar"] == "expanded-sidebar")
        {
        //Note "svg" will be moved to left, 150px
        $("svg").css("left", this["Left_Expanded_Position"])
        }
    }

    Check_Monitor_Dimensions()
    {
        $(".collapsed-background").css("height", this["Change_Height_to"]);
    }


}

class Big_Monitor_Dimensions extends Monitor_Dimensions
{
    Change_Height_to = 785;
    Collapsed_Sidebar_Dimensions: Record<string, number> = {"Width": 2083, "Height": 1080}
    Expanded_Sidebar_Dimensions: Record<string, number> = {"Width": 1983, "Height": 1080}
}

class Small_Monitor_Dimensions extends Monitor_Dimensions
{
    Change_Height_to = 485;
    Collapsed_Sidebar_Dimensions: Record<string, number> = {"Width": 1550, "Height": 780}
    Expanded_Sidebar_Dimensions: Record<string, number> = {"Width": 1450, "Height": 780}
}
