import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Div_of_Navlinks } from "../navlinks/div_of_navlinks";
import { Specific_Graph_Navlinks } from "../navlinks/specific_graph_navlinks";
import { Get_Graph_Categories } from "../../../custom_hooks/graph_context";
import { Background_Color_and_Visible_Grid, Overflow_Grid } from "../../../type_annotations/sidebar/component_grid";
import { Object_Entries_of_Graph } from "../../../type_annotations/graph/graph";
import { Use_Grid_and_Background_Color } from "../../../custom_hooks/hover_effects";

export function Specific_Graph(): JSX.Element[]
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let Graph_Categories = Get_Graph_Categories();

    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    return Object.entries(Graph_Categories)
    .map((Each_Graph_Category: Object_Entries_of_Graph, index: number): JSX.Element => 
    {
        let {   values: { Boolean_of_Display, Background_Color }, 
                actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color();

        //Note Incrementing index because rows start at 1, not 0
        let Grid_of_Specific_Graph = Create_Grid_for_Specific_Graph(++index);

        let ID_of_Div = `${Specific_NFT}-${Each_Graph_Category[0].toLowerCase()}`;

        //Note Each_Graph_Category[0] is the key of Graph_Categories. Each_Graph_Category[1] is the value of Graph_Categories which is an array
        let Navlinks =  <Div_of_Navlinks graph_navlinks={Each_Graph_Category[1]} >
                            <Specific_Graph_Navlinks graph_navlinks={Each_Graph_Category[1]} graph_type={ Each_Graph_Category[0] }/>  
                        </Div_of_Navlinks>;

        let All_Specific_Graph_Styles: Background_Color_and_Visible_Grid = {...Grid_of_Specific_Graph, ...Background_Color};

        return  (
                <div className="border-around-text" id={ ID_of_Div } key={ ID_of_Div } style={ All_Specific_Graph_Styles } 
                    onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                    onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                    <span className="center-text">{ Each_Graph_Category[0] }</span>
                    { Boolean_of_Display ? Navlinks : null }
                </div>
                );
    });
};

function Create_Grid_for_Specific_Graph(Row_Number: number): Overflow_Grid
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