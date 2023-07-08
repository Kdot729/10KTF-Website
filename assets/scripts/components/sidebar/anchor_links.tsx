//TODO Clean code up
export function Anchor_Links_Elements(Current_Hovered_Item: string): any
{
    let Graphs_Type = {
                        "Scatter": ["Basic"],
                        // "Scatter": "Basic",
                        // "Bar": "Volume",
                        "Bar": ["Volume", "Transactions"],
                        "Heatmap": ["Heatmap"]
                        // "Heatmap": "Heatmap"

    }

    let Anchor_Elements = Object.entries(Graphs_Type)
                                .map((Graph_Type: any) => 
                                {
                                    let All_Lowercase_Graph_Type = Graph_Type[0].toLowerCase()

                                    let ClassName_Layer = `${All_Lowercase_Graph_Type}-layer`
                                   
                                    console.log(Graph_Type[0])

                                    let Anchor_Links = Loop_Through_Links(All_Lowercase_Graph_Type, Graph_Type[1], Current_Hovered_Item)
                                    return(
                                        <div key={All_Lowercase_Graph_Type} className={ClassName_Layer}>
                                            <span>{Graph_Type[0]}</span>
                                            <div className="graph-links">
                                                {Anchor_Links}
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

function Loop_Through_Links(Graph_Type: any, Array_of_Links: [], Current_Hovered_Item: any): any
{


    let Elements = Array_of_Links.map((Link: string) =>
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