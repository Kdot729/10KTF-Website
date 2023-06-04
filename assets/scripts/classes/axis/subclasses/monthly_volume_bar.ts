export class X_Axis_of_Monthly_Volume_Bar extends X_Axis
{
    Axis_Generator: d3.ScaleBand<string>;
    X_Values: [];

    constructor()
    {
        super();

        let Data_Object = new Data_for_Monthly_Volume();
        this["X_Values"] = Data_Object.Get_Stored_X_Values;

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {

        this["Axis_Generator"] = d3.scaleBand()
                                    .domain(this["X_Values"])
                                    .range([0, this["Graph_Container"]["Width"] * 0.95])
                                    .padding(0.05);

    }

    // Note Bar "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            // .tickSize(-this["Graph_Container"]["Height"])
                            .ticks(this["Number_of_Ticks"]);          
    }
}