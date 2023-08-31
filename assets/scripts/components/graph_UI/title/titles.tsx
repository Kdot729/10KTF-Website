import { Graph_Title } from "./graph_title";
import { X_Title } from "./x_title";
import { Y_Title } from "./y_title";

export function Create_Titles_for_Graph(): JSX.Element
{
  return (
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="graph-container">
            <Graph_Title />
            <X_Title />
            <Y_Title />
          </g>
          );
};
        