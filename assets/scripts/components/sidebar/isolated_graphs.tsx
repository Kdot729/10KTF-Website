import { useGrid } from "../data/custom_hook";
import { Get_Isolated_NFT_in_Category } from "../data/custom_hook";
import { Text_for_Graph_Specific } from "./graph_specific_text";

export function Isolated_Graph(): JSX.Element[]
{
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
        //Note Key is the text for "span" elements. Values are text for the "navlink" elements
        let Graphs_Type =   {
            "Scatter": ["Basic"],
            "Bar": ["Volume", "Transactions"],
            "Heatmap": ["Heatmap"]
        };

    return Object.entries(Graphs_Type)
    //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
    .map((Graph_Type: [string, string[]], Outer_index: number): JSX.Element => 
    {
    console.log(Outer_index, Graph_Type[1])

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);
    // let Style_for_Graph_Text = Position_Graph_Text(++index, Graph_Type[1]);
    // let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();

    let Graph_Text_Div =    {
                        display: "grid",
                        gridColumn: "1 / span 1",
                        gridRow: `${++Outer_index} / span 1`,
                        gridTemplateRows: "50px",
                        gridTemplateColumns: "150px",
                
                        }

    let Graph_Text_Span =   {
                            display: "flex",
                            // display: "grid",
                            gridColumn: "1 / span 1",
                            gridRow: "1 / span 1",
                            gridTemplateRows: "50px",
                            gridTemplateColumns: "150px",
                        }

    //TODO This component is causing problem because it loops 4 times while which causes the 4 divs when you only need 3
    let Text =  <Text_for_Graph_Specific row_number={ Outer_index } graph_list={Graph_Type[1]} graph_type={ Graph_Type[0] }/>
    let Condition_for_Testing = isToggle ? Text : null;


    let ID_of_Div = `${Isolated_NFT}-${Graph_Type[0].toLowerCase()}`;

    return  (
        <div id={ ID_of_Div } style={ Graph_Text_Div } onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
            <span style={Graph_Text_Span} >{ Graph_Type[0] }</span>
            {/* { Condition_for_Testing } */}
            {/* { Text } */}
        </div>
        )
    });
}