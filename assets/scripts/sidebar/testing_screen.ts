import * as $ from "jquery";

export abstract class Sidebar_Dimensions
{
    Current_Screen_Width: number = screen.width;
    
    abstract Left_Sidebar_Position: number;
    abstract Height_of_Background_Sidebar: number;
    abstract Sidebar_Dimensions: Record<string, number>;

    constructor()
    {

        this.Change_Height_of_Background_Sidebar();
        this.Change_Left_Position_of_Graph();
        this.Check_Monitor_Dimensions();
    }

    Change_Left_Position_of_Graph(): void
    {
    
        $("svg").css("left", this["Left_Sidebar_Position"])
    }

    Change_Height_of_Background_Sidebar(): void
    {
        $(".collapsed-background").css("height", this["Height_of_Background_Sidebar"]);
    }

    abstract Check_Monitor_Dimensions(): void

    static Determine_Sidbar(): any
    {    
        let ID_of_Sidebar: string = $("#sidebar").attr("class");
        if (ID_of_Sidebar == "collapsed-sidebar")
        { 
            return new Collapsed_Sidebar();
    
        }
        else if (ID_of_Sidebar == "expanded-sidebar")
        {
            return new Expanded_Sidebar();
        }
    }

    public get Get_New_Sidebar_Dimensions()
    {
        return this["Sidebar_Dimensions"]
    }

}

class Collapsed_Sidebar extends Sidebar_Dimensions
{
    Left_Sidebar_Position: number = 50;
    Sidebar_Dimensions: Record<string, number>;
    Height_of_Background_Sidebar = 785;


    Check_Monitor_Dimensions(): void
    {
        if (this["Current_Screen_Width"] == 2133)
        {
            this["Sidebar_Dimensions"] = {"Width": 2083, "Height": 1080}
        }

        else if (this["Current_Screen_Width"] == 1600)
        {
            this["Sidebar_Dimensions"] = {"Width": 1550, "Height": 780}
        }
    }

}

class Expanded_Sidebar extends Sidebar_Dimensions
{
    Left_Sidebar_Position: number = 150;
    Sidebar_Dimensions: Record<string, number>;
    Height_of_Background_Sidebar = 485;

    Check_Monitor_Dimensions(): void
    {
        if (this["Current_Screen_Width"] == 2133)
        {
            this["Sidebar_Dimensions"] = {"Width": 1983, "Height": 1080}
        }

        else if (this["Current_Screen_Width"] == 1600)
        {
            this["Sidebar_Dimensions"] = {"Width": 1450, "Height": 780}
        }
    }
}


