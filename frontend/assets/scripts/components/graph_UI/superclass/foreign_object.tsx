import { Scatter_Tooltip_Container } from "../scatter/tooltip/tooltip_container";
import { Bar_Tooltip_Container } from "../bar/tooltip/tooltip_container";
import { Graph_Classification_Alias } from "../../../type_aliases/graph/categories";
import { Translate_Element } from "../../../type_aliases/tooltip/tooltip";
interface Deconstruct_Foreign_Object
{
    Translating_Rectangle_Element: Translate_Element;
    Width_of_Hover_Info: number;
    Height_of_Foreign_Object: number;
    Graph_Classification: Graph_Classification_Alias;
};

export let Foreign_Object = ({Translating_Rectangle_Element, Width_of_Hover_Info, Height_of_Foreign_Object, Graph_Classification}: Deconstruct_Foreign_Object): JSX.Element =>
{
    let CSS_of_Foregin_Object = { overflow: "visible" };

    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} 
                    transform={Translating_Rectangle_Element}
                    width={Width_of_Hover_Info } height={Height_of_Foreign_Object} 
                    style={CSS_of_Foregin_Object}>
                            {/*TODO Need to fix Scatter_Tooltip_Container. It has a g tag unlike Bar_Tooltip_Container which is causing the problem */}
                            {/* {Graph_Classification == "basic" ? <Scatter_Tooltip_Container /> : <Bar_Tooltip_Container />} */}
            </foreignObject>
            );
};