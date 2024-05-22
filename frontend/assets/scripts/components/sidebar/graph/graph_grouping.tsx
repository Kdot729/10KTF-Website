import { Navlink_Container } from "../navlinks/navlink_container";
import { Graph_Classification_Navlink } from "../navlinks/graph_classification_navlink";
import { Graph_Categories, Graph_Groupings } from "../../../type_aliases/categories";
import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects";
import { Single_Column_and_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { Specific_NFT_Context, Use_Context } from "../../../hooks/context/context";
import { createContext } from "react";

export function Graph_Grouping(): JSX.Element
{
    const Context_Graph_Categories = Use_Context(createContext(Graph_Categories))

    const Annotating_Graph_Groups = Object.entries(Context_Graph_Categories) as Graph_Groupings[];
    
    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    const Graph_Groups = Annotating_Graph_Groups.map(
    ([Graph_Group, Graph_Classification], index): JSX.Element => 
    { 
        const {   values: { Boolean_of_Display, Background_Color }, 
                actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color();

        //Note Incrementing index because rows start at 1, not 0
        const Grid_Styles = Create_Grid(++index);

        const ID_Attribute = `${Specific_NFT_Context()}-${Graph_Group.toLowerCase()}`;

        const Navlinks = <Navlink_Container Graph_Classification={Graph_Classification} >
                            <Graph_Classification_Navlink Graph_Classification={Graph_Classification} Graph_Group={Graph_Group}/>  
                        </Navlink_Container>

        const CSS_Styles: Single_Column_and_Row_Visible_Grid & Background_Color = {...Grid_Styles, ...Background_Color};

        return  (
                <div className="border-around-text" id={ID_Attribute} key={ID_Attribute} 
                    style={CSS_Styles} 
                    onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                    onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                    <span className="center-text">{Graph_Group}</span>
                    { Boolean_of_Display ? Navlinks : null }
                </div>
                );
    });
    return <div style={Create_Grid(2)}>{Graph_Groups}</div>
};

function Create_Grid(Row_Number: number): Single_Column_and_Row_Visible_Grid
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