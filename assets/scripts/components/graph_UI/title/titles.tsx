import { Graph_Title } from "./graph_title";
import { X_Title } from "./x_title";
import { Y_Title } from "./y_title";


export function Create_Titles_for_Graph(): JSX.Element
{

  return (
          <g className="graph-titles">
            <Graph_Title />
            <X_Title />
            <Y_Title />
          </g>
          )
}
        