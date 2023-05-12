import {Create_Volume_Bar_Graph} from "./bar.js"
import {Create_Basic_Scatter} from "./scatter.js"
function Load_Graph()
{
    {
        $.getJSON({
            //Note Goes to fuction initialize_graph() because it has /calling as route
            url: "/create_graph",                                   
            data: Get_Url_Parameters(),
            success: function (Mainupulated_Data) 
            {
              console.log(Mainupulated_Data)
              // Conditions_for_Graph(Get_Url_Parameters(), Mainupulated_Data)
              // console.table(Mainupulated_Data)
              // console.table(Get_Url_Parameters())
              // Create_Basic_Scatter(Mainupulated_Data);
            }
            })
        };
}

function Reload_Graph()
{
  //Note Clears the svg, so we can reload it
  $("svg").empty()
  {
      $.getJSON({
          //Note Goes to fuction initialize_graph() because it has /calling as route
          url: "/initialize_graph",                                   
          data: Get_Url_Parameters(),
          success: function (Mainupulated_Data) 
          { 
            Conditions_for_Graph(Get_Url_Parameters(), Mainupulated_Data)
            // Create_Basic_Scatter(Mainupulated_Data);
          }
          })
      };
}

function Conditions_for_Graph(Url_Parameters, data)
{
  let Graph_Name = Url_Parameters["Graph Name"].toLowerCase()
  if (Graph_Name == "basic")
  {Create_Basic_Scatter(data)}
  if (Graph_Name == "volume")
  {Create_Volume_Bar_Graph(data)}
}

function Get_Url_Parameters()
{
  let String_Url = window.location.href;
  let Split_Url = String_Url.split("/");

  return {"Graph Type": Split_Url[4],
                      "Graph Name": Split_Url[5],
                      "Stockroom Item": Split_Url[6]};
}

export {Load_Graph, Get_Url_Parameters, Reload_Graph}