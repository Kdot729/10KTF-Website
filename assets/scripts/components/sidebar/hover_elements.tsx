import { NavLink } from "react-router-dom";
import { Hex_Color } from "../../type_casting/type";

export function Create_Hover_Elements(Current_Hovered_NFT: string): JSX.Element
{

    //TODO Something is wrong with hover effects in "hover-effects.css". Also take a look at "div[class$="layer"] > span" in "text.css"
    let Container_for_Hover_Elements = Change_Href(Current_Hovered_NFT);

    return(
            <div className="graph-url-container">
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

function Change_Href(Current_Hovered_NFT: string)
{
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
    
            let Layer_ClassName = Create_Grid_for_Graph_Layer(++index)
            let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();
    
    
    
            //Note Deconstruct "isActive". "isActive" will be a boolean. This is how you type cast a dictionary while also descontructing
            let Change_Background_Color = ({isActive}: {isActive: boolean}): Record<string, Hex_Color> =>
                                    {
    
                                        return {
                                                    backgroundColor: isActive ? "#6C706E" : "#c9c7c5",
                                                    color: isActive ? "#000000 " : "#068A86"
                                                };
                                    };
    
            let Create_Anchor_Elements = (): JSX.Element =>
            {
                                                        
                let Anchor_Elements = Graph_Type[1].map(
                                                (Graph_Specificity: string): JSX.Element =>
                                                {
                                                    let Lowercase_Graph_Specificity = Graph_Specificity.toLowerCase();
                                                    let href = `graph/${Lowercase_Graph_Type}/${Lowercase_Graph_Specificity}/${Current_Hovered_NFT}`;
    
                                                    return(
                                                            <NavLink style={Change_Background_Color} key={Lowercase_Graph_Specificity} to={href} target="_blank">{Graph_Specificity} </NavLink>
                                                            );
                                                }
                                                )
                return(
                        <>
                            {Anchor_Elements}
                        </>
                    );
            };
    
            return(
                <div key={Lowercase_Graph_Type} style={Layer_ClassName}>
                    <span>{Graph_Type[0]}</span>
                    <div className="anchor-container">
                        {Create_Anchor_Elements()}
                    </div>
                </div>
            );
    
        });
}



