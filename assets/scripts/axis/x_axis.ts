class X_Axis
{

    protected X_Axis_Generator: any;
    protected X_Axis: any;
    protected Number_of_Ticks_X: number;

    Generate_Values_for_X_Axis(): void
    {
        this["X_Axis_Generator"] = d3.scaleTime()

                    //TODO Make beginning date dynamic. "2021-10-08" is when tools started trading. Other items started trading on different days
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]) as d3.ScaleTime<number, number, never>;
    }

    Generate_X_Axis(): void
    {
        this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
                            .ticks(this["Number_of_Ticks_X"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }

    Render_X_Axis(): void
    {
        //Note Create axes.
        this["svg"].append('g')
                    .attr('class', 'x-axis')

                    //Note Position x-axis at the bottom of the graph
                    .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                    .call(this["X_Axis"]);
    }


}
