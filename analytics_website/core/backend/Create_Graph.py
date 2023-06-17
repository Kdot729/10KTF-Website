from core.backend.dataframe.superclass import Dataframe

def Load_Graph(graph_name, graph_specificity, stockroom_item):




    #Note Url_Query_Parameters["Graph Name"] is graph specificty
    #Note Url_Query_Parameters["Stockroom Item"] is item
    data = Dataframe.Determine_Dataframe(graph_specificity, stockroom_item)
    data.Modify_Dataframe()
    data.Convert_Dataframe_to_Dictionary()
    return data.Send_Data_to_Frontend()

