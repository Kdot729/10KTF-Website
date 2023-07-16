import { scaleLinear, axisLeft } from "d3";

export async function Create_Y_Axis(Group_Selection: any, Height: number, Upper_Bound: any)
{
    let Y_Axis_Generator = scaleLinear()
    .domain([0, await Upper_Bound])
    .range([Height - 95, 0]);

    Group_Selection
    .append('g')
    .attr('class', "y-axis")
    .attr("transform", `translate(0, 0)`)
    .call(axisLeft(Y_Axis_Generator as any))

    return Y_Axis_Generator
}