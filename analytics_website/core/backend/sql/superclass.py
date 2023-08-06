from abc import ABC, abstractmethod
import pandas as panda
import datetime, psycopg2, os
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    def __init__(self):
        Database_URL = URL.create("postgresql+psycopg2", 
                                  username=os.getenv("user"), 
                                  password=os.getenv("password"), 
                                  host=os.getenv("host"), port=os.getenv("port"), 
                                  database=os.getenv("Database_Name"))

        self.Alchemy_Engine = create_engine(Database_URL)

    # #Note This will chose which graph object to instantiate 
    # @staticmethod
    # def Determine_Dataframe_for_Graph(Graph_Specificity, Dataframe_for_Graph):

    #     #Note import statement needs to be inside this function to avoid circular imports

    #     match Graph_Specificity:
    #         case "basic":
    #             return Basic_Scatter(Dataframe_for_Graph)
    #         case "transactions":
    #             return Transactions_Bar(Dataframe_for_Graph)
    #         case "volume":
    #             return Monthly_Volume(Dataframe_for_Graph)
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