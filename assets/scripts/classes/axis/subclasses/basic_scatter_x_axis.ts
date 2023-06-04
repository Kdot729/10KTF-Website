export class X_Axis_of_Basic_Scatter extends X_Axis
{
    Axis_Generator: d3.ScaleTime<number, number, never>;

    constructor()
    {
        super();
        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }
    
    Generate_Values_for_Axis(): void
    {
        this["Axis_Generator"] = d3.scaleTime()

                    
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]);
   
    }

    //Note Scatter "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            .ticks(this["Number_of_Ticks"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }
}