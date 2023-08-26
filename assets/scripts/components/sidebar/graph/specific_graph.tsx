import { useGrid } from "../../../custom_hooks/custom_hook";
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/custom_hook";
import { Div_of_Navlinks } from "../navlinks/div_of_navlinks";
import { Specific_Graph_Navlinks } from "../navlinks/specific_graph_navlinks";
import { useBackground_Color } from "../../../custom_hooks/custom_hook";
import { Hex_Color } from "../../../type_casting/type";
export function Specific_Graph(): JSX.Element[]
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    let Graphs_Type =   {
                            "Scatter": ["Basic"],
                            "Bar": ["Volume", "Transactions"],
                            "Heatmap": ["Heatmap"]
                        };

    return Object.entries(Graphs_Type)
    //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
    .map((Graph_Type: [string, string[]], index: number): JSX.Element => 
    {

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);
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

    //Note Incrementing index because rows start at 1, not 0
    let Grid_of_Specific_Graph = Create_Grid_for_Specific_Graph(++index);

    let ID_of_Div = `${Specific_NFT}-${Graph_Type[0].toLowerCase()}`;

    //Note Graph_Type[0] is the key of Graphs_Type. Graph_Type[1] is the value of Graphs_Type which is an array
    let Navlinks =  <Div_of_Navlinks graph_list={Graph_Type[1]} >
                        <Specific_Graph_Navlinks graph_list={Graph_Type[1]} graph_type={ Graph_Type[0] }/>  
                    </Div_of_Navlinks>;

    let Condition_for_Navlinks = isToggle ? Navlinks : null;

    let All_Specific_Graph_Styles = {...Grid_of_Specific_Graph, ...Hover_Text_Background_Color};
    return  (
            <div className="border-around-text" id={ ID_of_Div } key={ ID_of_Div } style={ All_Specific_Graph_Styles } 
                onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                <span className="center-text">{ Graph_Type[0] }</span>
                {/* { Condition_for_Navlinks } */}
                { Navlinks }
            </div>
            );
    });
};

interface Grid_of_Specific_Graph
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    gridTemplateRows: string;
    gridTemplateColumns: string;
    backgroundColor: Hex_Color;
};

function Create_Grid_for_Specific_Graph(Row_Number: number): Grid_of_Specific_Graph
{
    return  {
                display: "grid",
                gridColumn: "1 / span 1",
                gridRow: `${Row_Number} / span 1`,
                gridTemplateRows: "50px",
                gridTemplateColumns: "150px",
                backgroundColor: "#c9c7c5",
            };
};