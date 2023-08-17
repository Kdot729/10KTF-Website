import { NavLink } from "react-router-dom";
import { Hex_Color } from "../../type_casting/type";
import { useState } from "react";
export function Create_Hover_Elements(Current_Hovered_NFT: string): JSX.Element
{

    let [Display_for_Category_Text, Set_Display_for_Category_Text] = useState(false);

    let Display_Grid = () => { Set_Display_for_Category_Text(true) };

	let Hide_Grid = () => { Set_Display_for_Category_Text(false) };

    //TODO Something is wrong with hover effects in "hover-effects.css". Also take a look at "div[class$="layer"] > span" in "text.css"
    let Container_for_Hover_Elements = Create_Href_for_Current_NFT(Current_Hovered_NFT);


    let Div_Holding_Links = {display: "grid",
                            gridColumn: "1 / span 1",
                            gridRow: `2 / span 3`,
                            gridTemplateColumns: "150px",
                            gridTemplateRows: "repeat(3, 50px)",
                            /*Note "Horizontal bar" "z-index" is 2. So "scatter layer" just need to be higher */
                            zIndex: 3}


    return(<div className="ok" style={Div_Holding_Links}> 

                {Container_for_Hover_Elements} 
                </div>
                );

}

//Note This function is related to the css div span:hover + div[class="anchor-container"], div > span
function Create_Grid_for_Graph_Layer(index: number): Record<string, string | number>
{
    return {
                display: "grid",
                gridColumn: "1 / span 7",
                gridRow: `${index} / span 1`,
                gridTemplateColumns: "repeat(7, 150px)",
            
                /*Note "Horizontal bar" "z-index" is 2. So "scatter layer" just need to be higher */
                zIndex: 3
            }
}

//Note Deconstruct "isActive". "isActive" will be a boolean. This is how you type cast a dictionary while also descontructing
let Change_Background_Color = ({isActive}: {isActive: boolean}): Record<string, Hex_Color> =>
                        {

                            return {
                                        backgroundColor: isActive ? "#6C706E" : "#c9c7c5",
                                        color: isActive ? "#000000 " : "#068A86"
                                    };
                        };

let Create_Navlinks_Elements = (List_of_Graphs: string[], Lowercase_Graph_Type: string, Current_Hovered_NFT: string): JSX.Element[] =>
{
                             


    let Navlinks_Elements = List_of_Graphs.map(
        (Graph_Specificity: string, index: number): JSX.Element =>
        {
            let Div_Holding_Graphs_Specificty = {
                                                    display: "grid",
                                                    gridColumn: `${index} / span 1`,
                                                    gridRow: `1 / span 1`,
                                                    gridTemplateColumns: "150px"
                                                }

            let Lowercase_Graph_Specificity = Graph_Specificity.toLowerCase();
            let href = `graph/${Lowercase_Graph_Type}/${Lowercase_Graph_Specificity}/${Current_Hovered_NFT}`;

            return(<div style={Div_Holding_Graphs_Specificty}>
                    <NavLink className="center-nav-link" style={ Change_Background_Color } key={Lowercase_Graph_Specificity} to={href} target="_blank">{ Graph_Specificity }</NavLink>
                    </div>);
        })

    return Navlinks_Elements;

};
function Create_Href_for_Current_NFT(Current_Hovered_NFT: string)
{
    let [Display_Graph_for_NFT, Set_Display_Graph_for_NFT] = useState(false);

    let Display_Grid = () => { 
        Set_Display_Graph_for_NFT(true)
    };

let Hide_Grid = () => { Set_Display_Graph_for_NFT(false) };

    //Note Key is the text for "span" elements. Values are text for the "a" elements
    let Graphs_Type = {
        "Scatter": ["Basic"],
        "Bar": ["Volume", "Transactions"],
        "Heatmap": ["Heatmap"]

        };



    return Object.entries(Graphs_Type)
        //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
        .map((Graph_Type: [string, string[]], index: number): JSX.Element => 
        {
    
            let Div_Holding_Graphs = {display: "grid",
            gridColumn: `2 / span ${Graph_Type[1].length}`,
            gridRow: `1 / span 1`,
            gridTemplateColumns: `repeat(${Graph_Type[1].length}, 150px)`,
            gridTemplateRows: "repeat(1, 50px)",
            /*Note "Horizontal bar" "z-index" is 2. So "scatter layer" just need to be higher */
            zIndex: 3}


            let Grid_for_Graph_Layer = Create_Grid_for_Graph_Layer(++index)
            let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();
    
    
            return(
                <div className="swdfsdg" key={Lowercase_Graph_Type} style={Grid_for_Graph_Layer}>
                    {/* This span is affected by @Category-Span */}
                    <text className="graph-placeholder">{Graph_Type[0]}</text>
                    <div className="Div_Holding_Graphs" style={Div_Holding_Graphs}>
                        {Create_Navlinks_Elements(Graph_Type[1], Lowercase_Graph_Type, Current_Hovered_NFT)}
                    </div>
                    {/* <div className="anchor-container"> */}

                    {/* </div> */}
                </div>
            );
    
        });
}



