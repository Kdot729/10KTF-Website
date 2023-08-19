
export function Graph_Specific_Text(properties: any): any
{
    let { graph_length, word, index } = properties;
    console.log(graph_length, index)
    let Container_for_Graph_Specific = {
        display: "grid",
        gridColumn: `1 / span ${graph_length}`,
        gridRow: `${index++} / span 1`,
        gridTemplateColumns: `repeat(${graph_length}, 150px)`,
        // gridTemplateRows: `repeat(1, 50px)`,
    }

    let Graph_Specific_Text = {
        display: "flex",
        gridColumn: `${++index} / span 1`,
        gridRow: "1 / span 1",
        gridTemplateColumns: "150px",
    }

    return  (
            <div className="graph-lnks"style={ Container_for_Graph_Specific }>
                <span style={ Graph_Specific_Text }>{ word }</span>
            </div>
            )
}