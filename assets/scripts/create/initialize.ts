import {Create_Basic_Scatter} from "./scatter"
import {Create_Volume_Bar_Graph} from "./bar.js"
import { Base_Graph } from "../graph/superclass"

function Initialize_Graph(): void
{
    console.log("in Initialize_Graph")
    let graph = new Base_Graph()
    graph.Determine_Graph()
}





export {Initialize_Graph}