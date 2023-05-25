Render_X_Axis(): void
{
    //Note Create axes.
    this["svg"].append('g')
                .attr('class', 'x-axis')

                //Note Position x-axis at the bottom of the graph
                .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                .call(this["X_Axis"]);
}

//Important Need to look at "this["X_Axis_Generator"] as any". Maybe make this a generic function?
//Note "Create_X_Grid_Lines" is like "Create_X_Axis" function. Use 1 of the functions, not both.
Create_X_Grid_Lines(): void
{

    this["X_Grid_Lines"] = d3.axisBottom(this["X_Axis_Generator"] as any)
                //Note "tickSize" is the "grid lines"
                .tickSize(-this["Graph_Container"]["Height"])
                // .tickFormat('')
                .ticks(this["Number_of_Ticks_X"])
                .tickFormat(d3.timeFormat('%b-%y'));
}

//Note "Create_X_Grid_Lines" is like "Create_X_Axis" function. Use 1 of the functions, not both.
Append_X_Grid_Lines(): void
{
    this["svg"].append('g')
                .attr('class', 'x axis-grid')
                // .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                .call(this["X_Grid_Lines"]);
}

Generate_X_Axis(): void
{
    this["X_Axis_Generator"] = d3.scaleTime()

                //TODO Make beginning date dynamic. "2021-10-08" is when tools started trading. Other items started trading on different days
                .domain([new Date("2021-10-08T00:00"), new Date()])

                //! Times 0.95 to fit as many dates as possible. Hardcoded it
                .range([0, this["Graph_Container"]["Width"] * 0.95]) as d3.ScaleTime<number, number, never>;
}

Create_X_Axis(): void
{
    this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
                        .ticks(20)
                        //Note Get the "Month-Year"
                        .tickFormat(d3.timeFormat('%b-%y'));

}