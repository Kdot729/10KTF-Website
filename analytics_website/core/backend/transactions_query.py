import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker

panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

#Note Load environment variables from .env.
load_dotenv()

def Transactions_Query(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()

    Hold_Query = (f"""
                SELECT COALESCE(Sells.Seller, Buys.Buyer) as "Address", 
                COALESCE(Sells."Sold", 0) as "Sold", 
                COALESCE(Buys."Bought", 0) as "Bought",
                COALESCE(Sells."Sold", 0) +  COALESCE(Buys."Bought", 0) as "Total Transactions"
                FROM
                    (SELECT Seller, COUNT(Seller)::smallint as "Sold" 
                    FROM {Stockroom_Item} GROUP by Seller) Sells 
                    FULL OUTER JOIN
                    (SELECT Buyer, COUNT(Buyer)::smallint as "Bought" FROM {Stockroom_Item} GROUP by Buyer) Buys 
                ON Sells.Seller = Buys.Buyer
                ;""")
    
    with Alchemy_Engine.begin() as Connecting_to_Database:
        SQL_Query = text(Hold_Query)
        Query_Result = Connecting_to_Database.execute(SQL_Query)
        Query_as_Dictionary_in_Array = Query_Result.mappings().all()

        return Query_as_Dictionary_in_Array

