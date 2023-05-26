// class Y_Axis
// {
//     protected Y_Axis_Generator: any;
//     protected Y_Axis: any;
//     protected Number_of_Ticks_Y: number;

//     Generate_Values_for_Y_Axis(): void
//     {
//         this["Y_Axis_Generator"] = d3.scaleLinear()
//                     .domain([0, Math.ceil(this["Maximum_Value"] + 5)])
//                     .range([this["Graph_Container"]["Height"], 0]);
//     }

//     Generate_Y_Axis(): void
//     {
//         this["Y_Axis"] = d3.axisLeft(this["Y_Axis_Generator"])
//                             .ticks(10)

//                             //Important Harded coding the "tickSize"
//                             //Note "tickSize" is the "grid lines"
//                             .tickSize(-2050);

//                             //Important this should remove the y tick line near the number but it's giving an error
//                             // .selectAll(".domain, .tickline")
//                             // .remove();
//     }

//     Render_Y_Axis(): void
//     {
//         this["svg"].append('g')
//                     .attr('class', 'y-axis')
//                     // .attr("transform", `translate(20, 0)`)
//                     .call(this["Y_Axis"]);
//     }
// }


