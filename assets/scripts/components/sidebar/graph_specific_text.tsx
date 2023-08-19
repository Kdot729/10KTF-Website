
export function Graph_Specific_Text(properties: any): any
{
    let { word, index } = properties;

    let Container_for_Graph_Specific = {
        display: "grid",
        gridColumn: "1 / span 2",
        gridRow: `1 / span 1`,
        gridTemplateColumns: "repeat(2, 150px)",
        gridTemplateRows: `repeat(1, 50px)`,
    }

    let Graph_Specific_Text = {
        display: "flex",
        gridColumn: "2 / span 1",
        gridRow: "1 / span 1",
        gridTemplateColumns: "150px",
    }

    return  (
            <div style={ Container_for_Graph_Specific }>
                <span style={ Graph_Specific_Text }>Testing</span>
            </div>
            )
}