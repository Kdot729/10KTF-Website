//TODO Clean code up
export function Create_Hoverable_Elements(Current_Hovered_Item: string): JSX.Element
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

                                    let Anchor_Elements = Create_Anchor_Elements_Through_Loop();
                                    
                                    function Create_Anchor_Elements_Through_Loop(): JSX.Element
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
                                            <div className="graph-links">
                                                {Anchor_Elements}
                                            </div>
                                        </div>
                                    )

                                })



    return(
            <div className="stockroom-graphs">
                {Container_for_Hover_Elements}
            </div>
        )

}  



