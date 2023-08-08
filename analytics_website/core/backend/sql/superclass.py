from abc import ABC, abstractmethod
import pandas as panda, os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    def __init__(self, NFT):
        Database_URL = URL.create("postgresql+psycopg2", 
                                  username=os.getenv("user"), 
                                  password=os.getenv("password"), 
                                  host=os.getenv("host"), port=os.getenv("port"), 
                                  database=os.getenv("Database_Name"))

        self.Alchemy_Engine = create_engine(Database_URL)
        self.NFT = NFT

    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Dataframe_for_Graph(Graph_Specificity, NFT):

        #Note import statement needs to be inside this function to avoid circular imports
        from ..sql.subclasses.scatter import Default_Scatter
        from ..sql.subclasses.monthly_volume import Monthly_Volume
        
        match Graph_Specificity:
            case "basic":
                return Default_Scatter(NFT)
            case "transactions":
                return Transactions_Query(NFT)
            case "volume":
                return Monthly_Volume(NFT)
    #         case "heatmap":
    #             return Heatmap(Dataframe_for_Graph)
    #         case "sunburst":
    #             pass

    def Send_Query_Result_to_Frontend(self):
        with self.Alchemy_Engine.begin() as Connecting_to_Database:
            SQL_Query = text(self.Hold_Query)
            Query_Result = Connecting_to_Database.execute(SQL_Query)
            Query_as_Dictionary_in_Array = Query_Result.mappings().all()
            return Query_as_Dictionary_in_Array
        

class Transactions_Query(Query):
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""
                    SELECT COALESCE(Sells.Seller, Buys.Buyer) as "Address", 
                    COALESCE(Sells."Sold", 0) as "Sold", 
                    COALESCE(Buys."Bought", 0) as "Bought",
                    COALESCE(Sells."Sold", 0) +  COALESCE(Buys."Bought", 0) as "Total Transactions"
                    FROM
                        (SELECT Seller, COUNT(Seller)::smallint as "Sold" 
                        FROM {self.NFT} GROUP by Seller) Sells 
                        FULL OUTER JOIN
                        (SELECT Buyer, COUNT(Buyer)::smallint as "Bought" FROM {self.NFT} GROUP by Buyer) Buys 
                    ON Sells.Seller = Buys.Buyer
                    ;""")
        

    
