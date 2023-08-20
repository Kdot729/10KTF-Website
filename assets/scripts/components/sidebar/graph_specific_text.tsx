
export function Graph_Specific_Text(properties: any): any
{
    let { row_number, graph_length, word, index } = properties;
    console.log("graph length: ",graph_length, "index: ", index, "row number",row_number)
    let Container_for_Graph_Specific = {
        display: "grid",
        gridColumn: `2 / span ${graph_length}`,
        gridRow: `${row_number} / span 1`,
        gridTemplateColumns: `repeat(${graph_length}, 150px)`,
        gridTemplateRows: `repeat(1, 50px)`,
    }

    let Graph_Specific_Text = {
        display: "flex",
        gridColumn: `${++index} / span 1`,
        gridRow: `1 / span 1`,
        gridTemplateColumns: "150px"
        // gridTemplateRows: `50px`
    }

    return  (
            <div className="graph-lnks"style={ Container_for_Graph_Specific }>
                <span style={ Graph_Specific_Text }>{ word }</span>
                {/* <span style={ Graph_Specific_Text }>{ word }</span> */}
            </div>
            )
}

export function Testing_Text_for_Graph_Specific(properties: any): any
{
    let { row_number, graph_list } = properties;

    console.log(graph_list)
    let Amount_of_Columns_for_Graph_Specific = graph_list.length;
    let Container_for_Graph_Specific = {
        display: "grid",
        gridColumn: `2 / span ${Amount_of_Columns_for_Graph_Specific}`,
        gridRow: `${row_number} / span 1`,
        gridTemplateColumns: `repeat(${Amount_of_Columns_for_Graph_Specific}, 150px)`,
        gridTemplateRows: `repeat(1, 50px)`,
    }

    let Graph_Specific = graph_list.map((Graph_List: string, index: number) =>
    {
        let Graph_Specific_Text = {
            display: "flex",
            gridColumn: `${++index} / span 1`,
            gridRow: `1 / span 1`,
            gridTemplateColumns: "150px"
            // gridTemplateRows: `50px`
        }

        return <span style={ Graph_Specific_Text }>{ Graph_List }</span>
    }
    )
    return  (
        <div className="graph-lnks"style={ Container_for_Graph_Specific }>
            { Graph_Specific }
            {/* <span style={ Graph_Specific_Text }>{ word }</span> */}
        </div>
        )

}