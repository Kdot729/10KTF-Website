from abc import ABC, abstractmethod
import pandas as panda, os, numpy, math
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    Names_of_Weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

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

    @abstractmethod
    def Create_X_Axis_Values(self):
        pass

    @abstractmethod
    def Create_Y_Axis_Values(self):
        pass

    @abstractmethod
    def Format_Data_for_Frontend(self):
        pass
        
    @property
    def Get_Frontend_Data(self):
        return self.Frontend_Data  
    
    def Creating_Data_for_Graph(self):
        Data_to_Create_Graph =  {
                                    "X Axis": {self.X_Axis_Key: self.Create_X_Axis_Values()},

                                    #Note Reversing array because d3 renders top to bottom
                                    #Note The last element in the array will be at the top of the y axis
                                    #Note The first element in the array will be at the bottom of the y axis
                                    "Y Axis": {self.Y_Axis_Key: self.Finalize_List_for_Y_Axis()[::-1]}
                                }

        Data_to_Create_Graph["Data to Create Coordinates"] = self.Format_Data_for_Coordinates()

        return Data_to_Create_Graph
    
    def Finalize_List_for_Y_Axis(self):

        # Exact_Number_of_Ticks = 8
        self.Create_Y_Axis_Values()
        # self.Incrementor =  math.ceil(self.Maximum_ETH / Exact_Number_of_Ticks)
        # self.Max_Y_Value = self.Incrementor * Exact_Number_of_Ticks
        # self.Y_Axis = numpy.arange(0, self.Max_Y_Value, self.Incrementor).tolist()

        return numpy.arange(0, self.Max_Y_Value, self.Incrementor).tolist()
    
    def Create_Linear_Y_Axis_Values():
        pass
    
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
    
