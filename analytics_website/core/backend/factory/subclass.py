from core.backend.factory.superclass import Graph_Factory
import pandas as panda
import core.backend.dataframe.create as Create_Dataframe
from core.backend.dataframe.sublclasses.heatmap import Create_Heatmap_Dataframe
class Basic_Scatter_Graph(Graph_Factory):

    def __init__(self, graph, specificity, tool):
        super().__init__(graph, specificity, tool)
        

    def Create_Dataframe(self):
        self.Dataframe = super().Create_Dataframe().to_dict(orient='records')


class Transactions_Bar_Graph(Graph_Factory):
    
    def __init__(self, graph, specificity, tool):
        super().__init__(graph, specificity, tool)

    def Create_Dataframe(self):
        self.Dataframe = super().Create_Dataframe()
        self.Dataframe = Create_Dataframe.Create_Transactions_Bar_Dataframe(self.Dataframe)
class Volume_Bar_Graph(Graph_Factory):
    
    def __init__(self, graph, specificity, tool):
        super().__init__(graph, specificity, tool)

    def Create_Dataframe(self):
        self.Dataframe = super().Create_Dataframe()
        self.Dataframe = (Create_Dataframe.Create_Volume_Dataframe(self.Dataframe))

class Heatmap_Graph(Graph_Factory):
    
    def __init__(self, graph, specificity, tool):
        super().__init__(graph, specificity, tool)

    def Create_Dataframe(self):
        self.Dataframe = super().Create_Dataframe()
        self.Dataframe =  Create_Heatmap_Dataframe(self.Dataframe)

class Sunburst_Graph(Graph_Factory):
    
    def __init__(self, graph, specificity, tool):
        super().__init__(graph, specificity, tool)

    def Create_Dataframe(self):
        self.Dataframe = super().Create_Dataframe()
