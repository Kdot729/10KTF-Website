from abc import ABC, abstractmethod
import math
import pandas as panda, numpy
from dotenv import load_dotenv
from django.db import connection

#Note Load environment variables from .env.
load_dotenv()
class Query(ABC):

    Day_of_Week_Name = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    Skip_Key = []
    Timestamp_PSQL_Column = "Timestamp"
    Transaction_Hash_PSQL_Column = "Transaction Hash"
    ETH_PSQL_Column = "ETH"
    Sender_Address_Hash_PSQL_Column = "Sender Address Hash"
    Receiver_Address_Hash_PSQL_Column = "Receiver Address Hash"
    
    def __init__(self, NFT):
        self.NFT = NFT

    def Fetch_All_as_Dictionary(self):

        #Note Return all rows from a cursor as a dict. Assume the column names are unique
        columns = [col[0] for col in self.cursor.description]
        return [dict(zip(columns, row)) for row in self.cursor.fetchall()]

    def Connect_to_Database(self):
        self.cursor = connection.cursor()

    def Get_All_Tables(self):
        Find_All_Tables_SQL = f"""
                            SELECT *
                            FROM pg_catalog.pg_tables
                            WHERE schemaname != 'pg_catalog' 
                            AND 
                            schemaname != 'information_schema';
                            """
        self.cursor.execute(Find_All_Tables_SQL)
        result = self.Fetch_All_as_Dictionary()

        self.All_Tables_List = []

        for table in result:
            self.All_Tables_List.append(table['tablename'])

    def Filter_Bundle_Transactions(self):

        Numbers_of_Tables = len(self.All_Tables_List)
        Last_Table = self.All_Tables_List[Numbers_of_Tables - 1]
        Union_All_Query = ""
        Subquery_Name = "Subquery"

        for Individual_Table in self.All_Tables_List:
            Select_Union_Tables = f"""SELECT COUNT("{self.Transaction_Hash_PSQL_Column}"), "{self.Transaction_Hash_PSQL_Column}" from "{Individual_Table}" GROUP BY "{self.Transaction_Hash_PSQL_Column}" """
            if Individual_Table != Last_Table:
                Union_All_Query += f"{Select_Union_Tables} UNION ALL "
            elif Individual_Table == Last_Table:
                Union_All_Query += f"{Select_Union_Tables}"

            #Note count is the defualt column name for COUNT("{self.Transaction_Hash_PSQL_Column}")
            Remove_Bundle_Transactions_Query = f""" WHERE "{self.ETH_PSQL_Column}" != 0 
            AND
            "{self.Transaction_Hash_PSQL_Column}" NOT IN
            (
            SELECT "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}" FROM
            (
                {Union_All_Query}
            ) as "{Subquery_Name}"
                GROUP BY "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}"
                HAVING SUM("{Subquery_Name}".count) > 1
            ) """
        return Remove_Bundle_Transactions_Query
    
    def Execute_Query(self):
        self.cursor.execute(self.Query_Statement)
        result = self.Fetch_All_as_Dictionary()

        self.Dataframe = panda.DataFrame.from_dict(result)

    def Find_Table(self):
        Find_Table_SQL = f"""SELECT table_schema, table_name
                        FROM information_schema.tables
                        WHERE table_name ILIKE '%{self.NFT}%'
                            AND table_schema not in ('information_schema', 'pg_catalog')
                            AND table_type = 'BASE TABLE'
                        ORDER BY table_name,table_schema;"""
        
        self.cursor.execute(Find_Table_SQL)
        result = self.Fetch_All_as_Dictionary()
        self.Table_Name = result[0]["table_name"]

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
    def Format_Data_for_Frontend(self):
        pass

    def Create_Sequential_Values(self):
        pass
        
    @property
    def Frontend_Data(self):
        return self._Frontend_Data  
    
    @Frontend_Data.setter
    def Frontend_Data(self, Data_Function):
        self._Frontend_Data = Data_Function
    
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
        Data_to_Create_Graph["Skip Key"] = self.Skip_Key

        return Data_to_Create_Graph

    def Determine_Y(self):
        return self.Dataframe[self.Y_Axis_Key]
    
    def Calculate_Spread_Between_Axis_Values(self, Exact_Number_of_Ticks):
        Maximum_ETH = math.ceil(self.Determine_Y().max())
        return math.ceil(Maximum_ETH / Exact_Number_of_Ticks)
    
    def Create_Linear_Y_Axis_Values(self):

        #Note Linear Y axis needs to have exactly 8 ticks
        Exact_Number_of_Ticks = 8
        Spread = self.Calculate_Spread_Between_Axis_Values(8)
        Max_Y_Value = Spread * Exact_Number_of_Ticks

        #Note Minimum will always be 0
        return numpy.arange(0, Max_Y_Value, Spread).tolist()
    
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

    # Note We're buffering by adding the "Int_Quotient" to give extra "room"
    def Buffer_Number(self, Number, Round_to_Nearest):
        Int_Quotient = int(math.ceil(Number / float(Round_to_Nearest)))
        return (Int_Quotient * Round_to_Nearest) + Int_Quotient

