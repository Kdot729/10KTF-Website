from core.backend.dataframe.superclass import Dataframe

def Load_Graph(graph_name, graph_specificity, stockroom_item):




    #Note Url_Query_Parameters["Graph Name"] is graph specificty
    #Note Url_Query_Parameters["Stockroom Item"] is item
    Dataframe = Dataframe.Determine_Dataframe(graph_specificity, stockroom_item)
    Dataframe.Create_Dataframe()
    return Dataframe.Send_Data_to_Frontend()

