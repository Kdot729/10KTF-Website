from core.backend.factory.superclass import Graph_Factory

def Load_Graph(graph_name, graph_specificity, stockroom_item):

    print(graph_name, graph_specificity, stockroom_item)
    #Note Graph_Factory is abstract so you can't call Graph_Factory() by itself thats why it's chained with build_graph
    #Note Url_Query_Parameters["Graph Type"] is graph name
    #Note Url_Query_Parameters["Graph Name"] is graph specificty
    #Note Url_Query_Parameters["Stockroom Item"] is item
    graph = Graph_Factory.build_graph(graph_name, graph_specificity, stockroom_item)
    graph.Create_Dataframe()
    return graph.Send_Data_to_Frontend()

