import { NavLink } from "react-router-dom";
import { Hex_Color } from "../../type_casting/type";
//Note Deconstruct "isActive". "isActive" will be a boolean. This is how you type cast a dictionary while also descontructing
let Change_Background_Color = ({isActive}: {isActive: boolean}): Record<string, Hex_Color> =>
                        {

                            return {
                                        backgroundColor: isActive ? "#6C706E" : "#c9c7c5",
                                        color: isActive ? "#000000 " : "#068A86"
                                    };
                        };

export let Create_Navlinks_Elements = (List_of_Graphs: string[], Lowercase_Graph_Type: string, Current_Hovered_NFT: string): JSX.Element[] =>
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