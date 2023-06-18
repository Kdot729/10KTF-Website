from abc import ABC, abstractmethod
import pandas as panda

class Dataframe(ABC):

    def __init__(self, Graph_for_Dataframe):
        self.Dataframe = Graph_for_Dataframe
        


    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Graph_for_Dataframe(Graph_Specificity, Graph_for_Dataframe):

        #Note import statement needs to be inside this function to avoid circular imports
        from .sublclasses.heatmap import Heatmap
        from .sublclasses.transaction_bar import Transactions_Bar
        from .sublclasses.monthly_volume import Monthly_Volume
        from .sublclasses.basic_scatter import Basic_Scatter

        match Graph_Specificity:
            case "basic":
                return Basic_Scatter(Graph_for_Dataframe)
            case "transactions":
                return Transactions_Bar(Graph_for_Dataframe)
            case "volume":
                return Monthly_Volume(Graph_for_Dataframe)
            case "heatmap":
                return Heatmap(Graph_for_Dataframe)
            case "sunburst":
                pass

    @staticmethod
    def Create_Dataframe(Stockroom_Item):

        #Note Need to use "lower()" function because csv file are lowercased                     
        return panda.read_csv(f"core\\csv\\updated_{Stockroom_Item.lower()}_transactions.csv",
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



        




    

 
    