import { Graph_Title } from "../../graph_UI/title/graph_title";
import { X_Title } from "../../graph_UI/title/x_title";
import { Y_Title } from "../../graph_UI/title/y_title";


export function Create_Titles_for_Graph(): JSX.Element
{
  console.log(innerWidth)

  return (
          <g className="graph-titles">
            <Graph_Title />
            <X_Title />
            <Y_Title />
          </g>
          )
}
        