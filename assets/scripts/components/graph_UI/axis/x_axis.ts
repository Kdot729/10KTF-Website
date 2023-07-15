import { scaleTime, axisBottom, timeFormat} from "d3";

export function Create_X_Axis(Group_Selection: any, Width: number, Height: number)
{
    let X_Axis_Generator = scaleTime()          
    .domain([new Date("2021-10-08T00:00"), new Date()])
                
    //! Times 0.95 to fit as many dates as possible. Hardcoded it
    .range([0, Width * 0.95]);

    Group_Selection
    .append('g')
    .attr('class', "x-axis")
    //Note Position x-axis at the bottom of the graph
    .attr("transform", `translate(0, ${Height - 95})`)
    .call(axisBottom(X_Axis_Generator as any).tickFormat(timeFormat('%b-%Y')))

    return X_Axis_Generator
}