from core.backend.sql.superclass import Query


def Querying(Graph_Specificity, NFT):

    Picked_Graph = Query.Decide_Which_Query_to_Use(Graph_Specificity, NFT)
    Picked_Graph.Connect_to_Database()
    Picked_Graph.Get_All_Tables()
    Picked_Graph.Find_Table()
    Picked_Graph.Retrieve_Query_Statement()
    Picked_Graph.Execute_Query()
    Picked_Graph.Format_Data_for_Frontend()
    Picked_Graph.Frontend_Data = Picked_Graph.Creating_Data_for_Graph()
    return Picked_Graph.Get_Frontend_Data

