import os, psycopg2
import psycopg2.extras
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from dotenv import load_dotenv
#Note Load environment variables from .env.
load_dotenv()

def Query_Test(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", 
                                username=os.getenv("user"), 
                                password=os.getenv("password"), 
                                host=os.getenv("host"), port=os.getenv("port"), 
                                database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Testing = (f"""SELECT 
                date::DATE as "Date",
                SUM(eth) as "ETH"
                FROM {Stockroom_Item}
                GROUP BY "Date"
                ORDER BY "Date" DESC
                LIMIT 100
                ;""")

    # Table = (f"""SELECT 
    #          To_Char("All Dates"."Calendar Day", 'Mon-YY') as "Month Year",
    #          To_Char("All Dates"."Calendar Day", 'Day') AS "Name of Day",
    #          SUM("Placeholder ETH") as "Placeholder ETH"
    #          FROM
    #          (
    #          SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
    #          0::int as "Placeholder ETH"
    #          ) as "All Dates"
    #          GROUP BY "Month Year", "Name of Day"
    #          ORDER BY "Month Year" DESC
    #          LIMIT 10
    #          ;""")
    


    #! Dont' delete "Combined_Query"
    #TODO Use the function Sort_Dataframe_by_Acscending_Month_Year. 
    #TODO Just like monthly volume to sort it. 
    #TODO You need to pivot it anways so sort it in pandas
    Combined_Query = (f"""SELECT
                To_Char("Monthly Day of Week Sum"."Date", 'Mon-YY') as "Month Year",
                To_Char("Monthly Day of Week Sum"."Date", 'Day') AS "Name of Day",
                COALESCE(SUM("Monthly Day of Week Sum"."Daily Total Sum"), 0)::float as "Day of Week Total ETH"
                    FROM
                        (
                        SELECT 
                        COALESCE("All Dates"."Calendar Day", "Daily Sum"."Date") as "Date",
                        ROUND("All Dates"."Placeholder ETH" + "Daily Sum"."ETH"::numeric, 2) as "Daily Total Sum"
                        FROM
                        (SELECT 
                            date::DATE as "Date",
                            SUM(eth) as "ETH"
                            FROM {Stockroom_Item}
                            GROUP BY "Date") as "Daily Sum"
                        FULL OUTER JOIN
                            (SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
                            0::int as "Placeholder ETH") as "All Dates"
                        ON "Daily Sum"."Date" = "All Dates"."Calendar Day"
                        ) as "Monthly Day of Week Sum"
                GROUP BY "Month Year", "Name of Day"
                ORDER BY "Month Year" DESC
                ;""")

    with Alchemy_Engine.begin() as Connecting_to_Database:
        SQL_Query = text(Combined_Query)
        Query_Result = Connecting_to_Database.execute(SQL_Query)
        for x in Query_Result:
            print(x)