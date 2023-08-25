import { useGrid } from "../../data/custom_hook";
import { Get_Isolated_NFT_in_Category } from "../../data/custom_hook";
import { Div_of_Navlinks } from "../navlinks/div_of_navlinks";
import { Specific_Graph_Navlinks } from "../navlinks/specific_graph_navlinks";
import { useBackground_Color } from "../../data/custom_hook";

export function Specific_Graph(): JSX.Element[]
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

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);
    // let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();

    let Graph_Text_Div =    {
                                display: "grid",
                                gridColumn: "1 / span 1",
                                gridRow: `${++Outer_index} / span 1`,
                                gridTemplateRows: "50px",
                                gridTemplateColumns: "150px",
                                backgroundColor: "#c9c7c5",
                            };

    //Note Graph_Type[0] is the key of Graphs_Type. Graph_Type[1] is the value of Graphs_Type which is an array
    let Navlinks =  <Div_of_Navlinks graph_list={Graph_Type[1]} >
                        <Specific_Graph_Navlinks graph_list={Graph_Type[1]} graph_type={ Graph_Type[0] }/>  
                    </Div_of_Navlinks>;

    let Condition_for_Navlinks = isToggle ? Navlinks : null;

    let ID_of_Div = `${Isolated_NFT}-${Graph_Type[0].toLowerCase()}`;

    let [Hover_Text_Background_Color, { Change_Color, Reset_Color } ] = useBackground_Color("#2BC5FF");

    //Note This might need a custom hook?
    let Display_Grid_and_Change_Background_Color = () => 
                                        {
                                            Display_Grid(); 
                                            Change_Color();
                                        };

    let Hide_Grid_and_Reset_Background_Color = () => 
                                        {
                                            Hide_Grid();
                                            Reset_Color();
                                        };

    return  (
            <div className="border-around-text" id={ ID_of_Div } key={ ID_of_Div } style={ {...Graph_Text_Div, ...Hover_Text_Background_Color} } 
                onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                <span className="center-text">{ Graph_Type[0] }</span>
                { Condition_for_Navlinks }
                {/* { Navlinks } */}
            </div>
            )
    });
};