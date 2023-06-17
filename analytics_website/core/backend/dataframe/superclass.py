from abc import ABC, abstractmethod
import core.backend.dataframe.create as Create
import pandas as panda

class Dataframe(ABC):

    def __init__(self, tool):

        self.tool = tool
        self.Dataframe = self.Create_Starter_Dataframe()

    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Dataframe(specificity, tool):
        from .sublclasses.heatmap import Heatmap
        #Note import statement needs to be inside this function to avoid circular imports

        match specificity:
            case "basic":
                pass
            case "count":
                pass
            case "volume":
                pass
            case "heatmap":
                return Heatmap()
            case "sunburst":
                pass



    def Send_Dataframe_to_Frontend(self):
        return self.Dataframe

    def Create_Starter_Dataframe(self):

        #Note Need to use "lower()" function because csv file are lowercased                     
        return panda.read_csv(f"core\\csv\\updated_{self.tool.lower()}_transactions.csv",
                                            names=('Date', 'Hash', 'ETH', 'Seller', 'Buyer')
                                )
        

        




    

 
    