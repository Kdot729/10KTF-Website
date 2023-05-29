import { Check_Screen_Size } from "../sidebar/screen";

class Page_Container
{
    private SVG_Container: Record<string, number>;
    private Margin_Dictionary: Record<string, number>;
    private Graph_Container: Record<string, number>;
    
    Create_Margin_Container(): void
    {
        this.Margin_Dictionary = { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    }

    Create_SVG_Container(): void
    {
        this.SVG_Container = Check_Screen_Size()
    }

    Create_Graph_Container(): void
    {
        this.Graph_Container = 
        {
            "Width": this.SVG_Container["Width"] - this.Margin_Dictionary["Left"] - this.Margin_Dictionary["Right"],
            "Height": this.SVG_Container["Height"] - this.Margin_Dictionary["Top"] - this.Margin_Dictionary["Bottom"]
        }
    }
}