//TODO Create a dynamic way to render the anchor links
export function Anchor_Links_Elements(Current_Hovered_Item: string): any
{
    let Graphs_Type = {"Scatter": "Basic",
                        // "Scatter": ["Basic"],
                        "Bar": "Volume",
                        // "Bar": ["Volume", "Transactions"],
                        // "Heatmap": ["Heatmap"]
                        "Heatmap": "Heatmap"

    }
    
    //TODO Still need works because Graph_Type is an array so you to iterate over the array
    let Anchor_Elements = Object.entries(Graphs_Type)
                                .map((Graph_Type: any) => 
                                {
                                    let All_Lowercase_Graph_Type = Graph_Type[0].toLowerCase()

                                    let ClassName_Layer = `${All_Lowercase_Graph_Type}-layer`
                                    let href = `/graph/${All_Lowercase_Graph_Type}/${Graph_Type[1].toLowerCase()}/${Current_Hovered_Item}`

                                    console.log(Graph_Type[0], Graph_Type[1])

                                    return(
                                        <div key={All_Lowercase_Graph_Type} className={ClassName_Layer}>
                                            <span>{Graph_Type[0]}</span>
                                            <div className="graph-links">
                                                <a href={href} target="_blank">{Graph_Type[1]}</a>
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