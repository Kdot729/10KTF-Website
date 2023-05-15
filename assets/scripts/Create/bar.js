import * as d3 from 'd3';
import * as layout from "./layout.js";
import * as $ from "jquery";
function Create_Volume_Bar_Graph()
{
    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    let data = JSON.parse($("#data-json").text());

    console.table(data)
    let Maximum_Plot = d3.max(data.map(data => data["Total Month Sum"]))

    //Note Deconstructing object into 3 objects
    let {SVG_Container, Margin_Dictionary, Graph_Container} = layout.Create_Container()

    let Arrow_X_Values = Array_Index => new Date(Array_Index["Month Year"]);
    let Arrow_Y_Values = Array_Index => Array_Index["Total Month Sum"];
    
    let svg = layout.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    //Note Changed X_Axis_Generator
    let X_Axis_Generator = Generate_X_Axis(data, Graph_Container["Width"])
    let Y_Axis_Generator = Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    
    //Note Changed Create_X_Axis
    let Real_Create_X_Axis = Create_X_Axis(X_Axis_Generator)

    layout.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    layout.Render_X_Axis(svg, Real_Create_X_Axis, Graph_Container["Height"])
    layout.Render_Y_Axis(svg, layout.Create_Y_Axis(Y_Axis_Generator))

    layout.Append_Y_Grid_Lines(svg, layout.Create_Y_Grid_Lines(Y_Axis_Generator))

    //Organization Adding new code
    //Note Creating color palette
    let Group_Color = Create_Color_Palette()

    //Note Stacking the data
    let stackedData = Stack_Data(Group_Color, data)


    //Note Create Bar
    svg.append("g")
        .selectAll("g")
        // Enter in the stack data = loop key per key = group per group
        .data(stackedData)
        .enter().append("g")
        .attr("fill", color => 
            { 
                return Group_Color(color["key"]); 
            })
        .selectAll("rect")
        // enter a second time = loop subgroup per subgroup to add all rectangles
        .data(row => 
            { 
                return row; 
            })
        .enter().append("rect")
            .attr("x", row => 
                { 
                    // console.log(row.data["Month Year"])
                    // console.table(row.data) 
                    return X_Axis_Generator(row.data["Month Year"]); 
                })
            .attr("y", row => 
                { 
                    // console.table(row[1])
                    return Y_Axis_Generator(row[1]); 
                })
            .attr("height", row => 
                {
                // console.table(row[0], row[1])
                return Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]); 
                })
            .attr("width", X_Axis_Generator.bandwidth())

}
function Generate_X_Axis(data, Graph_Width)
{
    return d3.scaleBand()
            .domain(data.map(data => data["Month Year"]))
            .range([0, Graph_Width * 0.95])
            .padding([0.05]);
}

function Generate_Y_Axis(Graph_Height, Maximum_Plot)
{
    return d3.scaleLinear()
                //Note Round the number to the nearest hundred
                .domain([0, Math.ceil(Maximum_Plot /100)*100])
                .range([Graph_Height, 0]);
}


function Create_X_Axis(X_Axis_Generator)
{
    return d3.axisBottom(X_Axis_Generator)
            .ticks(20);
            
}
function Create_Color_Palette()
{
    return d3.scaleOrdinal()
            .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
            .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D'])
}

function Stack_Data(Group_Color, data)
{
    return d3.stack()
                .keys(Group_Color.domain())
                (data)
}
export {Create_Volume_Bar_Graph}