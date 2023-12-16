from abc import ABC, abstractmethod
import pandas as panda, os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    Names_of_Weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    X_Axis_Key = "X Axis"
    Y_Axis_Key = "Y Axis"

    def __init__(self, NFT):
        self.NFT = NFT

    def Connect_to_Database(self):
        Database_URL = URL.create(
                                    "postgresql+psycopg2", 
                                    username=os.getenv("user"), 
                                    password=os.getenv("password"), 
                                    host=os.getenv("host"), port=os.getenv("port"), 
                                    database=os.getenv("Database_Name")
                                )

        self.Alchemy_Engine = create_engine(Database_URL)
        Database_Connection = self.Alchemy_Engine.connect()

        self.Dataframe = panda.read_sql(self.Query_Statement, Database_Connection)

    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Decide_Which_Query_to_Use(Graph_Specificity, NFT):

        #Note import statement needs to be inside this function to avoid circular imports
        from ..sql.subclasses.scatter import Default_Scatter
        from ..sql.subclasses.monthly_volume import Monthly_Volume
        from ..sql.subclasses.transactions import Transactions
        from ..sql.subclasses.heatmap import Heatmap

        match Graph_Specificity:
            
            case "basic":
                return Default_Scatter(NFT)
            case "transactions":
                return Transactions(NFT)
            case "volume":
                return Monthly_Volume(NFT)
            case "heatmap":
                return Heatmap(NFT)
    #         case "sunburst":
    #             pass

    @abstractmethod
    def Retrieve_Query_Statement(self):
        pass

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        with self.Alchemy_Engine.begin() as Connecting_to_Database:
            SQL_Query = text(self.Query_Statement)
            Query_Result = Connecting_to_Database.execute(SQL_Query)
            self.Query_Result_as_Array_of_Dictionaries = Query_Result.mappings().all()  
        

    @property
    def Get_Query_Result_as_Array_of_Dictionaries(self):
        return self.Query_Result_as_Array_of_Dictionaries  
    
    def Sort_Dataframe_by_Acscending_Month_Year(self, Dataframe, Columns_to_Sort):
        try:
            #Note Convert "Month Year" column to "datetime"
            Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")

            #Note Sort the "Month Year" column by ascending year
            Dataframe = Dataframe.sort_values(by=Columns_to_Sort)

            #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
            Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime("%b-%Y")
            return Dataframe

        except:
            print("Column 'Month Year' doesn't exist in Dataframe")
    
