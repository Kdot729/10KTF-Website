from abc import ABC, abstractmethod
import core.backend.dataframe.create as Create
import pandas as panda

class Dataframe(ABC):

    def __init__(self):
        self.Dataframe = self.Create_Starter_Datafrane()

    def Create_Starter_Datafrane(Tool):

        #Note Need to use "lower()" function because csv file are lowercased                     
        return panda.read_csv(f"core\\csv\\updated_{Tool.lower()}_transactions.csv",
                                            names=('Date', 'Hash', 'ETH', 'Seller', 'Buyer')
        

 
    