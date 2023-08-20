import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";
import { Create_Navlinks_Elements } from "./navlinks";
import { useGrid } from "../data/custom_hook";
import { Text_for_Graph_Specific } from "./graph_specific_text";

export function Display_Graphs_for_NFT(): JSX.Element
{

    let [isToggle, {
		setToggle,
		Display_Grid,
		Hide_Grid
	  }] = useGrid(false);

    //Note Key is the text for "span" elements. Values are text for the "a" elements
    let Graphs_Type = {
        "Scatter": ["Basic"],
        "Bar": ["Volume", "Transactions"],
        "Heatmap": ["Heatmap"]

        };

    let Graph_Text =  Object.entries(Graphs_Type)
        //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
        .map((Graph_Type: [string, string[]], Outer_index: number): JSX.Element => 
        {
    
            // let Style_for_Graph_Text = Position_Graph_Text(++index, Graph_Type[1]);
            // let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();

            let Graph_Text_Span = {
                display: "flex",
                gridColumn: "1 / span 1",
                gridRow: `${++Outer_index} / span 1`,
                gridTemplateRows: "50px",
        
            }

            // let Text_for_Graph_Specific = Graph_Type[1].map((Graph_Specific: string, index: number) => 
            // {
            //     return <Graph_Specific_Text row_number={ Outer_index } graph_length={Graph_Type[1].length} word={ Graph_Specific } index={ index }/>
            // })

            let Text =  <Text_for_Graph_Specific row_number={ Outer_index } graph_list={Graph_Type[1]} graph_type={ Graph_Type[0] }/>
            let Condition_for_Testing = isToggle ? Text : null;
            return  (<>
                <span style={ Graph_Text_Span } onMouseEnter={ Display_Grid } >{ Graph_Type[0] }</span>
                    {/* { Text_for_Graph_Specific } */}
                    { Condition_for_Testing }
                    </>
                        // <div key={Graph_Type[0]} style={ Style_for_Graph_Text } className="text-for-graph" 
                        // onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid } >
                        // <span>{ Graph_Type[0] }</span>
                        // </div>);
                        )
            });

    let Length_of_Keys = Object.keys(Graphs_Type).length;


    let Graph_Div_Style = {
        display: "grid",
        gridColumn: "1 / span 1",
        gridRow: `2 / span ${Length_of_Keys}`,
        gridTemplateColumns: "150px",
        gridTemplateRows: `repeat(${Length_of_Keys}, 50px)`,

    }

        return  (
                    <div className="graph-div" style={Graph_Div_Style}>
                        { Graph_Text }
                    </div>
                )
}


//Note This function is related to the css div span:hover + div[class="anchor-container"], div > span
function Position_Graph_Text(index: number, Length_of_Specific_Graphs: string[]): Record<string, string | number>
{
    let Amount_of_Columns = Length_of_Specific_Graphs.length;
    return {
                display: "grid",
                gridColumn: `1 / span ${Amount_of_Columns}`,
                gridRow: `${index} / span 1`,
                // gridTemplateColumns: "150px",
                // gridTemplateRows: "repeat(3, 50px)",
                /*Note "Horizontal bar" "z-index" is 2. So "scatter layer" just need to be higher */
                zIndex: 3
            }
}

// export function Display_Graphs_for_NFT1(): JSX.Element[]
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