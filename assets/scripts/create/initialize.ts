import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import {Basic_Scatter_Class} from "../graph/subclasses/scatter/subclasses"
import {Volume_Monthly_Class} from "../graph/subclasses/bar/subclasses"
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
            Create_Graph(new Basic_Scatter_Class())
            break;
        case "volume":
            Create_Graph(new Volume_Monthly_Class())
    }
}

function Create_Graph(Graph_Object: any)
{

    Graph_Object.Create_Margin_Container()
    Graph_Object.Create_SVG_Container()
    Graph_Object.Create_Graph_Container()
    Graph_Object.Create_SVG_Graph()

    Graph_Object.Create_Graph_Titles()

    Graph_Object.Retrieve_Maximum_Value()

    //Organization X Axis Functions
    Graph_Object.Generate_Values_for_X_Axis()
    Graph_Object.Generate_X_Axis()
    Graph_Object.Render_X_Axis()

    //Organization Y Axis Functions
    Graph_Object.Generate_Values_for_Y_Axis()
    Graph_Object.Generate_Y_Axis()
    Graph_Object.Render_Y_Axis()



    Graph_Object.Check_for_Colors()
    Graph_Object.Create_Coordinates()
    // log(Graph_Object)
    // console.log(Graph_Object instanceof subclass.Basic_Scatter_Class)
    // console.log(Graph_Object instanceof subclass.Volume_Monthly_Class)
    
}

function log(object: any)
{
    console.log(object)
}

export {Initialize_Graph}