import { scaleLinear, axisLeft } from "d3";

export async function Generate_Y_Axis(Upper_Bound: any)
{
    let Y_Axis_Generator = scaleLinear()
            .domain([0, await Upper_Bound])
            .range([innerHeight - 95, 0]);

    return Y_Axis_Generator

}

export function Create_Y_Axis()
{
    let Y_Axis_Generater = Generate_Y_Axis(5);
    // Group_Selection
    // .append('g')
    // .attr('class', "y-axis")
    // .attr("transform", `translate(0, 0)`)
    // .call(axisLeft(await Y_Axis_Generator as any))

}