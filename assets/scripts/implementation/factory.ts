// import {Url} from "../classes/url"
// import {Graph_of_Basic_Scatter} from "../classes/graph/scatter_basic/create"
// import {Graph_of_Montly_Volume_Bar} from "../classes/graph/montly_volume_bar/create"
// import {Graph_of_Transactions_Bar} from "../classes/graph/transactions_bar/create"
// import {Graph_of_Heatmap} from "../classes/graph/heatmap/create"
// export class Graph_Builder
// {


//     constructor(Graph_Object: any)
//     {

//         //Important Uncomment this when testing
//         `${Graph_Object["X_Axis_Class"].Render_Axis()}`;
//         `${Graph_Object["X_Axis_Class"].Extra_Functions_to_Modify_Axis()}`;

//         `${Graph_Object["Y_Axis_Class"].Render_Axis()}`;

//         `${Graph_Object["Coordinates_Class"].Plot_Coordinates()}`;

//     }

//     static Implement_Graph(): any
//     {

//         switch(Url.Get_Graph_Specificity)
//         {
//             case "basic":
//                 return new Graph_Builder(new Graph_of_Basic_Scatter());

//             case "volume":
//                 return new Graph_Builder(new Graph_of_Montly_Volume_Bar());

//             case "transactions":
//                 return new Graph_Builder(new Graph_of_Transactions_Bar());

//             case "heatmap":
//                 return new Graph_Builder(new Graph_of_Heatmap()); 
//         }
//     }
// }



