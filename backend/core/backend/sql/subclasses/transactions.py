from ..superclass import Query
class Transactions(Query):
    
    X_Axis_Key = "Address"
    Y_Axis_Key = "Total Transactions"
    Ordinal_Domain = ["Sold", "Bought"]
    Skip_Key = [X_Axis_Key, Y_Axis_Key]
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        #Note Using variables because we're less likely to mistype the query
        Sold, Sells = "Sold", "Sells"
        Bought, Buys = "Bought", "Buys"
        self.Query_Statement = f"""
                    SELECT COALESCE({Sells}."{self.Sender_Address_Hash_PSQL_Column}", 
                        {Buys}."{self.Receiver_Address_Hash_PSQL_Column}") as "{self.X_Axis_Key}", 
                    COALESCE({Sells}."{Sold}", 0) as "{Sold}", 
                    COALESCE({Buys}."{Bought}", 0) as "{Bought}",
                    COALESCE({Sells}."{Sold}", 0) + COALESCE({Buys}."{Bought}", 0) as "{self.Y_Axis_Key}"
                    FROM"""
        
        Column_Names =  [
                            [self.Sender_Address_Hash_PSQL_Column, Sold, Sells],
                            [self.Receiver_Address_Hash_PSQL_Column, Bought, Buys]
                        ]
        
        Counting_SQL = ""
        On_SQL = ""
        Coalesce_SQL = ""
        Numbers_of_Columns = len(Column_Names)
        Last_Column = Column_Names[Numbers_of_Columns - 1]
        for Column_Array in Column_Names:

            Address_Hash_Type, New_Column_Name, Old_Column_Name = Column_Array[0], Column_Array[1], Column_Array[2]
            Coalesce_SQL += f"""COALESCE({Old_Column_Name}."{New_Column_Name}", 0) as "{New_Column_Name}", """
            Testing_SQL = f"""
                        (SELECT "{Address_Hash_Type}", 
                                COUNT("{Address_Hash_Type}")::smallint as "{New_Column_Name}" 
                                FROM "{self.Table_Name}" 
                                    WHERE "{self.ETH_PSQL_Column}" != 0
                                    GROUP by "{Address_Hash_Type}") {Old_Column_Name}
                        """
            if Last_Column != Column_Array:
                Counting_SQL += f"{Testing_SQL} FULL OUTER JOIN"
                On_SQL += f"""ON {Old_Column_Name}."{Address_Hash_Type}" = """
            elif Last_Column == Column_Array:
                Counting_SQL += f"{Testing_SQL}"
                On_SQL += f"""{Old_Column_Name}."{Address_Hash_Type}"; """

        Inner_SQL = Counting_SQL + On_SQL
        self.Query_Statement = f"{self.Query_Statement} {Inner_SQL}"
        print(Coalesce_SQL)
    def Create_X_Axis_Values(self):
        return self.Dataframe[self.X_Axis_Key].values.tolist()

    def Format_Data_for_Frontend(self):
        self.Frontend_Data = self.Creating_Data_for_Graph() 