//TODO Clean code up. Changed css class names for "stockroom-graphs" and "graph-links". 
//TODO "stockroom-graphs" can be changed to "graph-url-container"
//TODO "graph-links" can be changed to "anchor-container"
export function Create_Hover_Elements(Current_Hovered_Item: string): JSX.Element
{
    //Note Key is the text for "span" elements. Values are text for the "a" elements
    let Graphs_Type = {
                        "Scatter": ["Basic"],
                        "Bar": ["Volume", "Transactions"],
                        "Heatmap": ["Heatmap"]

                        }

    let Container_for_Hover_Elements = Object.entries(Graphs_Type)
                                //Note [string, []] is a tuple. First index is a String. Second index is an array
                                .map((Graph_Type: [string, []]): JSX.Element => 
                                {
                                    let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();

                                    let Layer_ClassName = `${Lowercase_Graph_Type}-layer`;
                                   
                                    console.log(Graph_Type);

                                    let Create_Anchor_Elements = (): JSX.Element =>
                                    {
                                                                                
                                        let Anchor_Elements = Graph_Type[1].map((Graph_Specificity: string) =>
                                                                        {
                                                                            let Lowercase_Graph_Specificity = Graph_Specificity.toLowerCase();
                                                                            let href = `/graph/${Lowercase_Graph_Type}/${Lowercase_Graph_Specificity}/${Current_Hovered_Item}`;

                                                                            return(
                                                                                    <a key={Lowercase_Graph_Specificity} href={href} target="_blank">{Graph_Specificity}</a>
                                                                                    )
                                                                        }
                                                                        )
                                        return(
                                                <>
                                                    {Anchor_Elements}
                                                </>
                                            )
                                    }

                                    return(
                                        <div key={Lowercase_Graph_Type} className={Layer_ClassName}>
                                            <span>{Graph_Type[0]}</span>
                                            <div className="anchor-container">
                                                {Create_Anchor_Elements()}
                                            </div>
                                        </div>
                                    )

                                })



    return(
            <div className="graph-url-container">
                {Container_for_Hover_Elements}
            </div>
        )

}  



