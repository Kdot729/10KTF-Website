import { scaleLinear, axisLeft } from "d3";

export function Create_Y_Axis(Group_Selection: any, Height: number)
{
    let Y_Axis_Generator = scaleLinear()
    .domain([0, 1])
    .range([Height - 95, 0]);

    Group_Selection
    .append('g')
    .attr('class', "y-axis")
    .attr("transform", `translate(0, 0)`)
    .call(axisLeft(Y_Axis_Generator as any))

    return Y_Axis_Generator
}