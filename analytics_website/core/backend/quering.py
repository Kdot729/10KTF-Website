from core.backend.sql.superclass import Query


def Querying(Graph_Specificity, NFT):

    Picked_Graph = Query.Decide_Which_Query_to_Use(Graph_Specificity, NFT)
    Picked_Graph.Specific_Query()
    Picked_Graph.Convert_Query_Result_as_Array_of_Dictionaries()
    print(Picked_Graph.Get_Query_Result_as_Array_of_Dictionaries)
    return Picked_Graph.Get_Query_Result_as_Array_of_Dictionaries

