from core.backend.dataframe.superclass import Dataframe

def Load_Graph(Graph_Specificity, Stockroom_Item):





    Stockroom_Dataframe = Dataframe.Create_Dataframe(Stockroom_Item)
    Graph_for_Dataframe = Dataframe.Determine_Graph_for_Dataframe(Graph_Specificity, Stockroom_Dataframe)
    
    Graph_for_Dataframe.Modify_Dataframe()
    Graph_for_Dataframe.Convert_Dataframe_to_Dictionary()
    return Graph_for_Dataframe.Send_Data_to_Frontend()

