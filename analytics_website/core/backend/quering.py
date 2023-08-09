from core.backend.sql.superclass import Query
from core.backend.database_testing import Query_Test

def Querying(Graph_Specificity, NFT):
    Query_Test(NFT)
    Picked_Graph = Query.Decide_Which_Query_to_Use(Graph_Specificity, NFT)
    Picked_Graph.Specific_Query()
    Picked_Graph.Convert_Query_Result_as_Array_of_Dictionaries()
    return Picked_Graph.Get_Query_Result_as_Array_of_Dictionaries

