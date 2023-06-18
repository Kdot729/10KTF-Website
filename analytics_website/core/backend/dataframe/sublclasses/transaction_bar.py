import pandas as panda
from ..superclass import Dataframe


class Transactions_Bar(Dataframe):
        
        def __init__(self, Graph_for_Dataframe): 
                super().__init__(Graph_for_Dataframe)

        def Modify_Dataframe(self):     
            Amount_Sold = self.Dataframe["Seller"].value_counts()
            Amount_Bought =  self.Dataframe["Buyer"].value_counts()

            #Note Convert series to Dataframe
            Amount_Sold_Dataframe = Amount_Sold.to_frame()
            Amount_BoughtDataframe = Amount_Bought.to_frame()
            
            Amount_Sold_Dataframe = Amount_Sold_Dataframe.reset_index(level=0)
            Amount_BoughtDataframe = Amount_BoughtDataframe.reset_index(level=0)

            Amount_Sold_Dataframe.columns = ["Address", "Sold"]
            Amount_BoughtDataframe.columns = ["Address", "Bought"]

            Combined_Dataframe = panda.concat([Amount_Sold_Dataframe, Amount_BoughtDataframe], axis=0).fillna(0)
            self.Dataframe = Combined_Dataframe.groupby(['Address']).sum().reset_index()
            Total_Transactions = self.Dataframe[["Sold", "Bought"]].sum(axis=1)

            self.Dataframe["Total Transactions"] = Total_Transactions
            return self.Dataframe