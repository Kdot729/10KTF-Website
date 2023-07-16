import { scaleLinear, axisLeft } from "d3";

export async function Generate_Y_Axis(Height: number, Upper_Bound: any)
{
    let Y_Axis_Generator = scaleLinear()
            .domain([0, await Upper_Bound])
            .range([Height - 95, 0]);

    return Y_Axis_Generator

}

export async function Create_Y_Axis(Group_Selection: any, Y_Axis_Generator: any)
{
    Group_Selection
    .append('g')
    .attr('class', "y-axis")
    .attr("transform", `translate(0, 0)`)
    .call(axisLeft(await Y_Axis_Generator as any))

}