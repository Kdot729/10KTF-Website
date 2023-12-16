from core.backend.sql.superclass import Query


def Querying(Graph_Specificity, NFT):

    Picked_Graph = Query.Decide_Which_Query_to_Use(Graph_Specificity, NFT)
    Picked_Graph.Retrieve_Query_Statement()
    Picked_Graph.Connect_to_Database()
    Picked_Graph.Format_Data_for_Frontend()
    return Picked_Graph.Get_Query_Result_as_Array_of_Dictionaries

