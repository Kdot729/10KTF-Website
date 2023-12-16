from ..superclass import Query
import pandas as panda


class Heatmap(Query):

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        self.Query_Statement = (f"""SELECT
                To_Char("Monthly Day of Week Sum"."Date", 'Mon-YY') as "Month Year",
                To_Char("Monthly Day of Week Sum"."Date", 'Dy') AS "Weekday Name",
                To_Char("Monthly Day of Week Sum"."Date", 'ID') AS "Numbered Day",
                COALESCE(SUM("Monthly Day of Week Sum"."Daily Total Sum"), 0)::float as "Weekday Total ETH"
                    FROM
                        (
                        SELECT 
                        COALESCE("All Dates"."Calendar Day", "Daily Sum"."Date") as "Date",
                        ROUND("All Dates"."Placeholder ETH" + "Daily Sum"."ETH"::numeric, 2) as "Daily Total Sum"
                        FROM
                        (SELECT 
                            date::DATE as "Date",
                            SUM(eth) as "ETH"
                            FROM {self.NFT}
                            GROUP BY "Date") as "Daily Sum"
                        FULL OUTER JOIN
                            (SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
                            0::int as "Placeholder ETH") as "All Dates"
                        ON "Daily Sum"."Date" = "All Dates"."Calendar Day"
                        ) as "Monthly Day of Week Sum"
                GROUP BY "Month Year", "Weekday Name", "Numbered Day"
                ORDER BY "Month Year" DESC
                ;""")

    def Heatmap_Query(self):
        Database_Connection = self.Alchemy_Engine.connect()
        Heatmap_Dataframe = panda.read_sql(self.Query_Statement, Database_Connection)

        #Note Remove the spaces in the column because the SQL gives us spaces for some reason
        Heatmap_Dataframe["Weekday Name"] = Heatmap_Dataframe["Weekday Name"].str.strip()

        Columns_to_Sort = ["Month Year", "Numbered Day"]
        Heatmap_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(Heatmap_Dataframe, Columns_to_Sort)
       
        Heatmap_Dataframe = Heatmap_Dataframe.drop(["Numbered Day"], axis="columns")
        
        return Heatmap_Dataframe.to_dict(orient='records')

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Heatmap_Query()

