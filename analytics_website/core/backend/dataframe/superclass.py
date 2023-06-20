from abc import ABC, abstractmethod
import pandas as panda
import datetime
class Dataframe(ABC):

    def __init__(self, Dataframe_for_Graph):
        self.Dataframe = Dataframe_for_Graph
        
    panda.set_option('display.max_rows', None)
    panda.set_option('display.max_columns', None)
    panda.set_option('display.width', None)
    panda.set_option('display.max_colwidth', None)


    #Note This will chose which graph object to instantiate 
    @staticmethod
    def Determine_Dataframe_for_Graph(Graph_Specificity, Dataframe_for_Graph):

        #Note import statement needs to be inside this function to avoid circular imports
        from .sublclasses.heatmap import Heatmap
        from .sublclasses.transaction_bar import Transactions_Bar
        from .sublclasses.monthly_volume import Monthly_Volume
        from .sublclasses.basic_scatter import Basic_Scatter

        match Graph_Specificity:
            case "basic":
                return Basic_Scatter(Dataframe_for_Graph)
            case "transactions":
                return Transactions_Bar(Dataframe_for_Graph)
            case "volume":
                return Monthly_Volume(Dataframe_for_Graph)
            case "heatmap":
                return Heatmap(Dataframe_for_Graph)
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


    def Truncate_Date_to_Year_Month_Day_in_Dataframe(self):
        Shorten_Date = []
        for i in range(0, len(self.Dataframe)):

                #Note Indexing the timestamp to get only the year-month-day
                Shorten_Date.append(self.Dataframe["Date"].iloc[i][:10])

        self.Dataframe["Date"] = Shorten_Date

    def Sum_ETH_Amount_of_Date(self):
                
        self.Dataframe = self.Dataframe.groupby("Date").sum("ETH")

        #Note Make "Date" a column
        self.Dataframe = self.Dataframe.reset_index(level=0)

    def Send_Data_to_Frontend(self):
        return self.Get_Data
    
    def Truncate_Timestamp(self, Strftime_Parameter):
        # print(type(Strftime_Parameter))
        Storing_Timestamps = []
        
        for index in range(0, len(self.Dataframe)):
            Split_Date = self.Dataframe["Date"][index][:10]
            

            Truncated_Timestamp = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime(Strftime_Parameter)
            Storing_Timestamps.append(Truncated_Timestamp)

        return Storing_Timestamps
    
    def Truncate_Timestamp_for_Abbreviated_Month_and_Year(self):
            
        Abbreviated_Name_of_Months = self.Truncate_Timestamp('%b')
        Year_as_4_Digits = self.Truncate_Timestamp('%Y')

        Zip_Timestamp = list(zip(Abbreviated_Name_of_Months, Year_as_4_Digits))
        Timestamp_Dataframe = panda.DataFrame(Zip_Timestamp,
                                                    columns =["Month", "Year"])
            
        Timestamp_Dataframe["Month Year"] = Timestamp_Dataframe["Month"] + "-" + Timestamp_Dataframe["Year"]
        return Timestamp_Dataframe["Month Year"].tolist()

    

    




        




    

 
    