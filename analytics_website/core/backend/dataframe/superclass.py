from abc import ABC, abstractmethod
import core.backend.dataframe.create as Create
import pandas as panda

class Dataframe(ABC):

    def __init__(self, graph, specificity, tool):
        self.graph = graph
        self.specificity = specificity
        self.tool = tool
        self.Dataframe = self.Create_Starter_Dataframe()

    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Dataframe(graph, specificity, tool):
        
        #Note import statement needs to be inside this function to avoid circular imports

        match specificity:
            case "basic":
                pass
            case "count":
                pass
            case "volume":
                pass
            case "heatmap":
                pass
            case "sunburst":

 
    def Create_Dataframe(self):
        return Create.Create_Basic_Dataframe(self.tool)


    def Send_Data_to_Frontend(self):
        return self.Dataframe

    def Create_Starter_Dataframe(Tool):

        #Note Need to use "lower()" function because csv file are lowercased                     
        return panda.read_csv(f"core\\csv\\updated_{Tool.lower()}_transactions.csv",
                                            names=('Date', 'Hash', 'ETH', 'Seller', 'Buyer')
                                )
        

        




    

 
    