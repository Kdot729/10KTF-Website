import * as d3 from 'd3';
import * as layout from "./layout";
import * as $ from "jquery";
import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"

function Create_Volume_Bar_Graph(Bar_Data: interface_casting.Monthly_Volume[])
{
    // // console.table(Bar_Data)

    // let Maximum_Plot = layout.Get_Max_Value(Bar_Data, "Total Month Sum")

    // //Note Deconstructing object into 3 objects
    // let {SVG_Container, Margin_Dictionary, Graph_Container} = layout.Create_Container()

    // //Important Uncommented is original code                                                                                  
    // // let Arrow_X_Values = (Array_Index: any) => new Date(Array_Index["Month Year"]);
    // // let Arrow_Y_Values = (Array_Index: any) => Array_Index["Total Month Sum"];

    // let Arrow_X_Values = layout.Create_X_Values("Month Year")
    // let Arrow_Y_Values = layout.Create_Y_Values("Total Month Sum")

    
    // let svg = layout.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    // //Note Changed X_Axis_Generator
    // let X_Axis_Generator = Generate_X_Axis(Bar_Data, Graph_Container["Width"])
    // let Y_Axis_Generator = Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    

    // layout.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    // //Note Changed Create_X_Axis
    // let Real_Create_X_Axis = Create_X_Axis(X_Axis_Generator)

    // layout.Render_X_Axis(svg, Real_Create_X_Axis, Graph_Container["Height"])
    // layout.Render_Y_Axis(svg, layout.Create_Y_Axis(Y_Axis_Generator))

    // layout.Append_Y_Grid_Lines(svg, layout.Create_Y_Grid_Lines(Y_Axis_Generator))



    //Organization Adding new code
    //Note Creating color palette
    // let Group_Color: any = Create_Color_Palette()

    //Note Stacking the data
    // let stackedData = Stack_Data(Group_Color, Bar_Data)
    // console.log(stackedData)

    //Important implementing everything under here
    //Note Create Bar
    // svg.append("g")
    //     .selectAll("g")
    //     // Enter in the stack data = loop key per key = group per group
    //     .data(stackedData)
    //     .enter().append("g")
    //     .attr("fill", (color: any) => 
    //         { 
    //             return Group_Color(color["key"]); 
    //         })
    //     .selectAll("rect")
    //     // enter a second time = loop subgroup per subgroup to add all rectangles
    //     .data((row: number[]): number[] => 
    //         { 
    //             // console.log(row)
    //             return row; 
    //         })
    //     .enter().append("rect")

    //         //Important not sure what the "type" for "row" is, so used "any"
    //         .attr("x", (row: any): number => 
    //             { 
    //                 // console.log(X_Axis_Generator(row.data["Month Year"]))
    //                 // console.table(row)
    //                 // console.table(row["data"])
                    
    //                 //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
    //                 return X_Axis_Generator(row["data"]["Month Year"]); 
    //             })
    //         .attr("y", (row: any): number => 
    //             { 
    //                 // console.table(typeof(row))
    //                 return Y_Axis_Generator(row[1]); 
    //             })
    //         .attr("height", (row: any): number => 
    //             {
    //             // console.table(row)
    //             // console.table(Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]))
    //             return Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]); 
    //             })
    //         .attr("width", X_Axis_Generator.bandwidth())

}
function Generate_X_Axis(Bar_Data: any, Graph_Width: number): d3.ScaleBand<string>
{
    return d3.scaleBand()
    
    // layout.Create_X_Values("Month Year")
            .domain(Bar_Data.map((Bar_Data: any) => Bar_Data["Month Year"]))
            .range([0, Graph_Width * 0.95])
            .padding(0.05);
}

function Generate_Y_Axis(Graph_Height: number, Maximum_Plot: number): d3.ScaleLinear<number, number, never>
{
    return d3.scaleLinear()
                //Note Round the number to the nearest hundred
                .domain([0, Math.ceil(Maximum_Plot /100)*100])
                .range([Graph_Height, 0]);
}


function Create_X_Axis(X_Axis_Generator: d3.ScaleBand<string>): d3.Axis<d3.AxisDomain>
{
    return d3.axisBottom(X_Axis_Generator)
            .ticks(20);           
}
function Create_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
{
    return d3.scaleOrdinal()
            .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
            .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D'])
}

//Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
//Important Confused  what the return type is. So, using
function Stack_Data(Group_Color: any, Bar_Data: any): any
{
    console.table(Bar_Data)
    return d3.stack()
                .keys(Group_Color.domain())(Bar_Data)
}
export {Create_Volume_Bar_Graph}