from abc import ABC, abstractmethod
import pandas as panda, os, numpy, math
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    Day_of_Week_Name = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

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
    def Calculate_Spread_Between_Axis_Values(self):
        pass

    @abstractmethod
    def Format_Data_for_Frontend(self):
        pass
        
    @property
    def Get_Frontend_Data(self):
        return self.Frontend_Data  
    
    #TODO Need to make superclass bar function Creating_Data_for_Graph
    def Creating_Data_for_Graph(self):
        Data_to_Create_Graph =  {
                                    "X Axis": {self.X_Axis_Key: self.Create_X_Axis_Values()},

                                    #Note Reversing array because d3 renders top to bottom
                                    #Note The last element in the array will be at the top of the y axis
                                    #Note The first element in the array will be at the bottom of the y axis
                                    "Y Axis": {self.Y_Axis_Key: self.Create_Linear_Y_Axis_Values()[::-1]}
                                }

        Data_to_Create_Graph["Data to Create Coordinates"] = self.Convert_Dataframe_to_Record_Dictionary()
        Data_to_Create_Graph["Ordinal Domain"] = self.Ordinal_Domain

        return Data_to_Create_Graph

    #TODO Create a class for when y axis is scaleLinear and scaleBand thats inherits Query?
    #Note Currently this class only works if the y axis is linear
    def Create_Linear_Y_Axis_Values(self):

        #Note Linear Y axis needs to have exactly 8 ticks
        Exact_Number_of_Ticks = 8
        Spread = self.Calculate_Spread_Between_Axis_Values(8)
        Max_Y_Value = Spread * Exact_Number_of_Ticks

        #Note Minimum will always be 0
        return numpy.arange(0, Max_Y_Value, Spread).tolist()
    
    def Create_Sequential_Values(self):
        pass

    def Convert_Dataframe_to_Record_Dictionary(self):
        return self.Dataframe.to_dict(orient="records")
    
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
    
