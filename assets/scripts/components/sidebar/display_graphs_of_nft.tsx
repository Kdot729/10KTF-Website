import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";
import { Create_Navlinks_Elements } from "./navlinks";
import { useGrid } from "../data/custom_hook";
import { Text_for_Graph_Specific } from "./graph_specific_text";
import { Get_Isolated_NFT_in_Category } from "../data/custom_hook";

export function Display_Graphs_of_NFT(): JSX.Element
{

    let Isolated_NFT = Get_Isolated_NFT_in_Category();

    //Note Key is the text for "span" elements. Values are text for the "navlink" elements
    let Graphs_Type =   {
                            "Scatter": ["Basic"],
                            "Bar": ["Volume", "Transactions"],
                            "Heatmap": ["Heatmap"]
                        };

    let Graph_Specifc = Object.entries(Graphs_Type)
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

    let Length_of_Keys = Object.keys(Graphs_Type).length;

    let Graph_Div_Style =   {
                                display: "grid",
                                gridColumn: "1 / span 1",
                                gridRow: `2 / span ${Length_of_Keys}`,
                                gridTemplateColumns: "150px",
                                gridTemplateRows: `repeat(${Length_of_Keys}, 50px)`,
                            }

    
    let ID_of_Isolated_NFT_Graphs = `${Isolated_NFT}-graphs`

    return  (
        	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            //Note Adding a z index could help solve the hover effects
            <div id={ ID_of_Isolated_NFT_Graphs } style={Graph_Div_Style}>
                { Graph_Specifc }
            </div>
            )
}



// export function Display_Graphs_of_NFT1(): JSX.Element[]
// {

//     let [isToggle, {
// 		setToggle,
// 		Display_Grid,
// 		Hide_Grid
// 	  }] = useGrid(false);

//     let Hovered_NFT = Selector_for_Current_Hovered_NFT();
//     // let Current_Hovered_NFT = Change_NFT_for_Href(Hovered_NFT);
//     // console.log(Hovered_NFT)
//     let Hover_Elements = Create_Hover_Elements(Hovered_NFT);

//     // return Hover_Elements

//     //Note Key is the text for "span" elements. Values are text for the "a" elements
//     let Graphs_Type = {
//         "Scatter": ["Basic"],
//         "Bar": ["Volume", "Transactions"],
//         "Heatmap": ["Heatmap"]

//         };


//     return Object.entries(Graphs_Type)
//         //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
//         .map((Graph_Type: [string, string[]], index: number): JSX.Element => 
//         {
    
//             let Div_Holding_Graphs =    {
//                                             display: "grid",
//                                             gridColumn: `2 / span ${Graph_Type[1].length}`,
//                                             gridRow: `1 / span 1`,
//                                             gridTemplateColumns: `repeat(${Graph_Type[1].length}, 150px)`,
//                                             gridTemplateRows: "repeat(1, 50px)"
//                                         };

//             let Grid_for_Graph_Layer = Create_Grid_for_Graph_Layer(++index);
//             let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();
    
    
//             let Navlinks_Elements = Create_Navlinks_Elements(Graph_Type[1], Lowercase_Graph_Type, Hovered_NFT);

//             let Condition_for_Displaying_Navlinks = isToggle ? <div className="Div_Holding_Graphs" style={ Div_Holding_Graphs }> { Navlinks_Elements} </div> : null

//             return(
//                 <div className="swdfsdg" key={Lowercase_Graph_Type} style={Grid_for_Graph_Layer}>
//                     <span className="graph-placeholder" onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid } >{Graph_Type[0]}</span>
//                         { Condition_for_Displaying_Navlinks }
//                 </div>
//             );
    
//         });
// }

//Delete? What's the point of this function
// function Change_NFT_for_Href(Hovered_NFT: any): string
// {
//     if (typeof Hovered_NFT !== "string")
//     {    
//         let Stringify_Redux_State = JSON.stringify(Hovered_NFT)
//         let JSONify_Redux_State = JSON.parse(Stringify_Redux_State)
        
//         return JSONify_Redux_State["payload"]
//     }
//     else
//     {
//         return Hovered_NFT
//     }
// }