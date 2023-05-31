import {Page_Container} from "./page_container";
import { Url } from "./url"
export class Titles
{
    readonly Page_Container: any

    constructor()
    {
        this["Page_Container"] = new Page_Container()   
        console.table(this["Page_Container"])
    }

    Create_X_Axis_Title(): void
    {

    console.log(this["Page_Container"]["Graph_Container"]["Height"])
    //Note Add x-axis title
        this["Page_Container"]["svg"].append("text")
                    .attr("class", "x-axis-title")
                    .attr("fill", "black")
                    .attr("x", this["Page_Container"]["Graph_Container"]["Width"] / 2)

                    //Important "main" branch has "+45" and x axis fits on screen, instead of "-55" . Not sure why layout is different
                    .attr("y", this["Page_Container"]["Graph_Container"]["Height"] - 55)
                    .text("Date"); 
    }

    Create_Y_Axis_Title(): void
    {
        //Note Add y-axis title
        this["Page_Container"]["svg"].append("text")
                    .attr("class", "y-axis-title")
                    .attr("fill", "black")
                    .text("ETH")

                    //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
                    .attr("transform", `translate(${-(Page_Container["Margin_Dictionary"]["Left"] / 2)}, ${(this["Page_Container"]["Graph_Container"]["Height"] / 2)}) rotate(-90)`); 
    } 

    Create_Graph_Title(): void
    {
        //Note "charAt(0).toUpperCase()" capitalizes the first letter
        //Note "slice(1)" takes the rest of the word after the first letter
        let Graph_Title = Url["Stockroom_Item"].charAt(0).toUpperCase() + Url["Stockroom_Item"].slice(1)

        //Note Add title to graph
        this["Page_Container"]["svg"].append("text")
                    .attr("class", "graph-title")
                    .attr("x", this["Page_Container"]["Graph_Container"]["Width"] / 2)
                    .attr("y", -15)
                    .text(Graph_Title); 
    }
}