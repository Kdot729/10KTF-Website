export function Create_Background_for_Graph(SVG_Selection_Container: any, Width: number, Height: number)
{
    SVG_Selection_Container                       
    .append("rect")
    .attr('width', Width)
    .attr('height', Height)
    .attr("fill", "#E4ECE8")  
    .lower()
}