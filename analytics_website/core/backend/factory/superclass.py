from datetime import date
from abc import ABC, abstractmethod
import core.backend.Dataframe_Related.Create as Create

class Graph_Factory(ABC):

    date_dictionary = {"Min Date": '2021-10-08',
                        "Max Date": date.today()}

    def __init__(self, graph, specificity, tool):
        self.graph = graph
        self.specificity = specificity
        self.tool = tool

        
    #Note This will chose which graph object to instantiate 
    @staticmethod
    def build_graph(graph, specificity, tool):
        
        #Note import statement needs to be inside this function to avoid circular imports
        import core.backend.factory.subclass as subclass

        match specificity:
            case "basic":
                return subclass.Basic_Scatter_Graph(graph, specificity, tool)
            case "count_transactions":
                return subclass.Count_Bar_Graph(graph, specificity, tool)
            case "volume":
                return subclass.Volume_Bar_Graph(graph, specificity, tool)
            case "heatmap":
                return subclass.Heatmap_Graph(graph, specificity, tool)
            case "sunburst":
                return subclass.Sunburst_Graph(graph, specificity, tool)
            
        # if specificity == "basic":
        #     return subclass.Basic_Scatter_Graph(graph, specificity, tool)
        # elif specificity == "count_transactions":
        #     return subclass.Count_Bar_Graph(graph, specificity, tool)
        # elif specificity == "volume":
        #     return subclass.Volume_Bar_Graph(graph, specificity, tool)
        # elif specificity == "heatmap":
        #     return subclass.Heatmap_Graph(graph, specificity, tool)
        # elif specificity == "sunburst":
        #     return subclass.Sunburst_Graph(graph, specificity, tool)
  

    def Create_Dataframe(self):
        return Create.Create_Basic_Dataframe(self.tool)


    def Send_Data_to_Frontend(self):
        return self.Dataframe
    




        