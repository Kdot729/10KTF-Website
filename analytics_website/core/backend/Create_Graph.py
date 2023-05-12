from backend.factory.superclass import Graph_Factory

def Load_Graph(Url_Query_Parameters):
    # print(Url_Query_Parameters)
    #Note Graph_Factory is abstract so you can't call Graph_Factory() by itself thats why it's chained with build_graph
    #Note Url_Query_Parameters["Graph Type"] is graph name
    #Note Url_Query_Parameters["Graph Name"] is graph specificty
    #Note Url_Query_Parameters["Stockroom Item"] is item
    graph = Graph_Factory.build_graph(Url_Query_Parameters["Graph Type"], Url_Query_Parameters["Graph Name"], Url_Query_Parameters["Stockroom Item"])
    graph.Create_Dataframe()
    return graph.Send_Data_to_Frontend()

def page_rerender(frontend_dictionary): 
    pass
