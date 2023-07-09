//TODO Clean code up
export function Anchor_Links_Elements(Current_Hovered_Item: string): JSX.Element
{
    let Graphs_Type = {
                        "Scatter": ["Basic"],
                        "Bar": ["Volume", "Transactions"],
                        "Heatmap": ["Heatmap"]

    }

    let Anchor_Elements = Object.entries(Graphs_Type)
                                //Note [string, []] is a tuple. First index is a String. Second index is an array
                                .map((Graph_Type: [string, []]): JSX.Element => 
                                {
                                    let Lowercase_Graph_Type = Graph_Type[0].toLowerCase();

                                    let Layer_ClassName = `${Lowercase_Graph_Type}-layer`;
                                   
                                    console.log(Graph_Type);

                                    let Anchor_Elements = Create_Anchor_Elements_Through_Loop(Lowercase_Graph_Type, Graph_Type[1], Current_Hovered_Item);
                                    
                                    function Create_Anchor_Elements_Through_Loop(Graph_Type: any, Array_of_Links: [], Current_Hovered_Item: any): any
                                    {
                                                                                
                                        let Elements = Array_of_Links.map(
                                                                            (Link: string) =>
                                                                            {
                                                                                let New_Link = Link.toLowerCase()
                                                                                let href = `/graph/${Graph_Type}/${New_Link}/${Current_Hovered_Item}`

                                                                                return(
                                                                                        <a key={New_Link} href={href} target="_blank">{Link}</a>
                                                                                )
                                                                            }
                                                                        )
                                        return(
                                                <>
                                                    {Elements}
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
                {Anchor_Elements}
            </div>
        )

}  



