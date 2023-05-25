//Note "Create_Y_Grid_Lines" is like "Create_Y_Axis" function. Use 1 of the functions, not both.
Create_Y_Grid_Lines(): void
{
    this["Y_Grid_Lines"] = d3.axisLeft(this["Y_Axis_Generator"])
                            //Important Harded coding the "tickSize"
                            //Note "tickSize" is the "grid lines"
                            .tickSize(-2050)
                            // .tickFormat('')
                            .ticks(10);
}    

//Note "Append_Y_Grid_Lines" is like "Generate_Y_Axis" function. Use 1 of the functions, not both.
Append_Y_Grid_Lines(): void
{
    this["svg"].append('g')
                .attr('class', 'y axis-grid')
                .call(this["Y_Grid_Lines"]);
}

Render_Y_Axis(): void
{
    this["svg"].append('g')
                .attr('class', 'y-axis')
                // .attr("transform", `translate(20, 0)`)
                .call(this["Y_Axis"]);
}

Create_Y_Axis(): void
{
    this["Y_Axis"] = d3.axisLeft(this["Y_Axis_Generator"])
                        .ticks(10);

                        //Important this should remove the y tick line near the number but it's giving an error
                        // .selectAll(".domain, .tickline")
                        // .remove();
}

Generate_Y_Axis(): void
{
    this["Y_Axis_Generator"] = d3.scaleLinear()
                .domain([0, Math.ceil(this["Maximum_Value"] + 5)])
                .range([this["Graph_Container"]["Height"], 0]);
}