from abc import ABC, abstractmethod
import pandas as panda

class Dataframe(ABC):

    def __init__(self, tool):

        self.tool = tool
        self.Dataframe = self.Create_Dataframe()


    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Dataframe(specificity, tool):

        #Note import statement needs to be inside this function to avoid circular imports
        from .sublclasses.heatmap import Heatmap
        from .sublclasses.transaction_bar import Transactions_Bar
        from .sublclasses.monthly_volume import Monthly_Volume
        from .sublclasses.basic_scatter import Basic_Scatter

        match specificity:
            case "basic":
                return Basic_Scatter(tool)
            case "transactions":
                return Transactions_Bar(tool)
            case "volume":
                return Monthly_Volume(tool)
            case "heatmap":
                return Heatmap(tool)
            case "sunburst":
                pass

    def Create_Dataframe(self):

        #Note Need to use "lower()" function because csv file are lowercased                     
        return panda.read_csv(f"core\\csv\\updated_{self.tool.lower()}_transactions.csv",
                                        names=('Date', 'Hash', 'ETH', 'Seller', 'Buyer')
                                )
    
    @abstractmethod
    def Modify_Dataframe(self):
        pass

    @property
    def Get_Data(self):
        return self.Dictionary_of_Data
    
    def Convert_Dataframe_to_Dictionary(self):
        self.Dictionary_of_Data = self.Dataframe.to_dict(orient='records')




    def Send_Data_to_Frontend(self):
        return self.Get_Data



        




    

 
    