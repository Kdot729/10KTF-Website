from abc import ABC, abstractmethod
import pandas as panda
import os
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
            print(Query_as_Dictionary_in_Array)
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
        
class Monthly_Volume(Query):
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'Day') AS "Name of Day",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {self.NFT}
                    GROUP BY "Month Year", "Name of Day"
                    ;""")
        

    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Name of Day"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

        Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()

        #Note Removes "column name", "Name of Day" and sets it to none
        Monthy_Volume_Dataframe.columns.name = None

        #Note Skip the first columns which is "Month Year". Then sum the "Week Days" for the new column 
        Monthy_Volume_Dataframe["Total Month Sum"] = Monthy_Volume_Dataframe.iloc[:, 1:].sum(axis="columns")

        #Note Remove the trailing and ending spaces in the column names. Spaces inbetween words aren't affected
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.strip()

        return self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe)

    def Sort_Dataframe_by_Acscending_Month_Year(self, Dataframe):
            try:
                #Note Convert "Month Year" column to "datetime"
                Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")

                #Note Sort the "Month Year" column by ascending year
                Dataframe = Dataframe.sort_values(by='Month Year')

                #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
                Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime('%b-%Y')
                return Dataframe.to_dict(orient='records')

            except:
                print("Column 'Month Year' doesn't exist in Dataframe")

    def Send_Query_Result_to_Frontend(self):
        return self.Monthly_Volume_Query()
    
class Default_Scatter(Query):

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):
        self.Hold_Query = (f"""SELECT 
                            date as "Date",
                            hash as "Hash",
                            eth as "ETH",
                            seller as "Seller",
                            buyer as "Buyer"
                            FROM {self.NFT};""")
