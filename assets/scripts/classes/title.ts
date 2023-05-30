import { Page_Container } from "./page_container";

export class Titles
{
    private readonly Container: any

    constructor()
    {
        this["Container"] = new Page_Container()
    }

    Create_X_Axis_Title(): void
    {

    //Note Add x-axis title
        this["Container"]["svg"].append("text")
                    // .attr("class", "title")
                    .attr("fill", "black")
                    .attr("x", this["Container"]["Graph_Container"]["Width"] / 2)
                    .attr("y", this["Container"]["Graph_Container"]["Height"] + 45)
                    .text("Date"); 
    }

    Create_Y_Axis_Title(): void
    {
        //Note Add y-axis title
        this["Container"]["svg"].append("text")
                    // .attr("class", "title")
                    .attr("fill", "black")
                    .text("ETH")

                    //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
                    .attr("transform", `translate(${-(this["Container"]["Margin_Dictionary"]["Left"] / 2)}, ${(this["Container"]["Graph_Container"]["Height"] / 2)}) rotate(-90)`); 
    } 

    Add_Title(): void
    {
        //Note "charAt(0).toUpperCase()" capitalizes the first letter
        //Note "slice(1)" takes the rest of the word after the first letter
        // let title = this["Stockroom_Item"].charAt(0).toUpperCase() + this["Stockroom_Item"].slice(1)

        // //Note Add title to graph
        this["Container"]["svg"].append("text")
                    // .attr("class", "title")
                    .attr("x", this["Container"]["Graph_Container"]["Width"] / 2)
                    .attr("y", -15)
                    .text("good"); 
    }
}