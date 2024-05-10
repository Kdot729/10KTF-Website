import { Custom_Use_Context, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { Div_of_Navlinks } from "../navlinks/div_of_navlinks";
import { Specific_Graph_Navlinks } from "../navlinks/specific_graph_navlinks";
import { Graph_Categories, Graph_Categories_Alias } from "../../../hooks/context/graph_context";
import { Graph_Groupings } from "../../../type_aliases/categories";
import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects";
import { Single_Column_and_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Specific_Graph(): JSX.Element[]
{
    const Specific_NFT = Custom_Use_Context<All_Lowercase_Underscore_NFTs>(Specific_NFT_in_Category)

    const Context_Graph_Categories = Custom_Use_Context<Graph_Categories_Alias>(Graph_Categories)

    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    return Object.entries(Context_Graph_Categories)
    .map((Graph_Group: Graph_Groupings, index: number): JSX.Element => 
    {
        const {   values: { Boolean_of_Display, Background_Color }, 
                actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color();

        //Note Incrementing index because rows start at 1, not 0
        const Grid_of_Specific_Graph = Create_Grid_for_Specific_Graph(++index);

        const ID_of_Div = `${Specific_NFT}-${Graph_Group[0].toLowerCase()}`;

        //Note Graph_Group[0] is the key of Context_Graph_Categories. Graph_Group[1] is the value of Context_Graph_Categories which is an array
        const Navlinks =  <Div_of_Navlinks graph_navlinks={Graph_Group[1]} >
                            <Specific_Graph_Navlinks graph_navlinks={Graph_Group[1]} graph_type={ Graph_Group[0] }/>  
                        </Div_of_Navlinks>;

        const All_Specific_Graph_Styles: Single_Column_and_Row_Visible_Grid & Background_Color = {...Grid_of_Specific_Graph, ...Background_Color};

        return  (
                <div className="border-around-text" id={ ID_of_Div } key={ ID_of_Div } style={ All_Specific_Graph_Styles } 
                    onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                    onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                    <span className="center-text">{ Graph_Group[0] }</span>
                    { Boolean_of_Display ? Navlinks : null }
                </div>
                );
    });
};

function Create_Grid_for_Specific_Graph(Row_Number: number): Single_Column_and_Row_Visible_Grid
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