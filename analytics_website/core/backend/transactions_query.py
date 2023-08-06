import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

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

    #Note Get all unique address from "Seller" and "Buyer"
    # SQL_Command = (f"""SELECT
    #                 Seller from {Stockroom_Item}
    #                 UNION
    #                 SELECT Buyer from {Stockroom_Item}
    #                 ;""")
    
    #Note Combine these statements with a union?
    SQL_Command_Sells = (f"""SELECT Seller,
                 COUNT(Seller) as "Sells"
                 from {Stockroom_Item}
                 GROUP by Seller
                 ;""")
    
    SQL_Command_Buys = (f"""SELECT Buyer,
                COUNT(Buyer) as "Buys"
                from {Stockroom_Item}
                GROUP by Buyer
                ORDER by COUNT(Buyer) DESC
                LIMIT 10
                ;""")
    #Note Combine these statements with a union?
    
    #Note Use this to check. This address has 10 buys
#     SQL_Commands = (f"""SELECT *
#             FROM {Stockroom_Item}
#             WHERE Buyer = '0xd8d366c986df2d95fa1e8dddd3ad12a234471750'
#             ;""") 

    #TODO Look up what COALESCE does
    Testing = (f"""
                SELECT COALESCE(Sells.Seller, Buys.Buyer) as "Address", 
                COALESCE(Sells."Sold", 0) as "Sold", 
                COALESCE(Buys."Bought", 0) as "Bought" 
                FROM
                    (SELECT Seller, COUNT(Seller)::smallint as "Sold" 
                    FROM {Stockroom_Item} GROUP by Seller) Sells 
                    FULL OUTER JOIN
                    (SELECT Buyer, COUNT(Buyer)::smallint as "Bought" FROM {Stockroom_Item} GROUP by Buyer) Buys 
                ON Sells.Seller = Buys.Buyer
                ;""")

    Transactions_Dataframe = panda.read_sql(Testing, Database_Connection)
    print(Transactions_Dataframe)

