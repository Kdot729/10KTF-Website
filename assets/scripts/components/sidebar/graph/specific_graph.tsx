import { useGrid, useBackground_Color } from "../../../custom_hooks/hover_effects";
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Div_of_Navlinks } from "../navlinks/div_of_navlinks";
import { Specific_Graph_Navlinks } from "../navlinks/specific_graph_navlinks";
import { Get_Graph_Categories } from "../../../custom_hooks/graph_context";
import { CSS_of_Specific_Graph, Pre_CSS_of_Specific_Graph } from "../../../type_annotations/sidebar/component_grid";
import { Object_Entries_of_Graph } from "../../../type_annotations/graph";

export function Specific_Graph(): JSX.Element[]
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let Graph_Categories = Get_Graph_Categories();

    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    return Object.entries(Graph_Categories)
    .map((Graph_Type: Object_Entries_of_Graph, index: number): JSX.Element => 
    {

        let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
        let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#2BC5FF");

            //Note This might need a custom hook?
            let Display_Grid_and_Change_Background_Color = () => 
            {
                Display_Grid(); 
                Change_Background_Color();
            };

            let Hide_Grid_and_Reset_Background_Color = () => 
            {
                Hide_Grid();
                Reset_Background_Color();
            };

        //Note Incrementing index because rows start at 1, not 0
        let Grid_of_Specific_Graph = Create_Grid_for_Specific_Graph(++index);

        let ID_of_Div = `${Specific_NFT}-${Graph_Type[0].toLowerCase()}`;

        //Note Graph_Type[0] is the key of Graph_Categories. Graph_Type[1] is the value of Graph_Categories which is an array
        let Navlinks =  <Div_of_Navlinks graph_navlinks={Graph_Type[1]} >
                            <Specific_Graph_Navlinks graph_navlinks={Graph_Type[1]} graph_type={ Graph_Type[0] }/>  
                        </Div_of_Navlinks>;

        let Condition_for_Navlinks = Boolean_of_Display ? Navlinks : null;

        let All_Specific_Graph_Styles = {...Grid_of_Specific_Graph, ...Background_Color} as CSS_of_Specific_Graph;

        return  (
                <div className="border-around-text" id={ ID_of_Div } key={ ID_of_Div } style={ All_Specific_Graph_Styles } 
                    onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                    onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                    <span className="center-text">{ Graph_Type[0] }</span>
                    { Condition_for_Navlinks }
                </div>
                );
    });
};

function Create_Grid_for_Specific_Graph(Row_Number: number): Pre_CSS_of_Specific_Graph
{
    return  {
                display: "grid",
                gridColumn: "1 / span 1",
                gridRow: `${Row_Number} / span 1`,
                gridTemplateRows: "50px",
                gridTemplateColumns: "150px",
                overflow: "visible"
            };
};