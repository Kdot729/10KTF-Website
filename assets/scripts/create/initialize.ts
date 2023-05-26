import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as subclass from "../graph/subclasses"
import * as generic_functions from "../generic/generic_functions";

function Initialize_Graph(): void
{

    Determine_Graph()

}

function Determine_Graph()
{
    //Note 5th index is the graph specificity
    let Graph_Specificity = generic_functions.Split_Url()[5]

    switch (Graph_Specificity) 
    {
        case "basic":
            Create_Graph(new subclass.Basic_Scatter_Class())
            break;
        case "volume":
            Create_Graph(new subclass.Volume_Monthly_Class())
    }
}

function Create_Graph(Graph_Object: any)
{

    Graph_Object.Retrieve_Maximum_Value()


    Graph_Object.Create_All_Containers()
    Graph_Object.Create_SVG_Graph()

    Graph_Object.Create_Graph_Titles()

    //Organization X Axis Functions
    Graph_Object.Generate_X_Axis()
    Graph_Object.Create_X_Axis()
    Graph_Object.Render_X_Axis()

    //Organization Y Axis Functions
    Graph_Object.Generate_Y_Axis()
    // Graph_Object.Create_Y_Axis()

    //Important either use "Generate, Create, Render" function or "Generate, Create_Grid_Lines, Append" function
    // Graph_Object.Render_Y_Axis()

    // Graph_Object.Create_X_Grid_Lines()
    // Graph_Object.Append_X_Grid_Lines()

    Graph_Object.Create_Y_Grid_Lines()
    Graph_Object.Append_Y_Grid_Lines()

    Graph_Object.Check_for_Colors()
    Graph_Object.Create_Coordinates()
    log(Graph_Object)
    
}

function log(object: any)
{
    console.log(object)
}

export {Initialize_Graph}