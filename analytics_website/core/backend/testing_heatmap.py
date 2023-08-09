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

    Table = (f"""SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
             0::int as "Placeholder ETH"
             ORDER BY "Calendar Day" DESC
             LIMIT 10
             ;""")
    

    Combined_Query = (f""" SELECT 
            COALESCE("All Dates"."Calendar Day", "Daily Sum"."Date") as "Date",
            "All Dates"."Placeholder ETH" + "Daily Sum"."ETH" as "Daily Total Sum"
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
            LIMIT 10;""")

    with Alchemy_Engine.begin() as Connecting_to_Database:
        SQL_Query = text(Combined_Query)
        Query_Result = Connecting_to_Database.execute(SQL_Query)
        for x in Query_Result:
            print(x)