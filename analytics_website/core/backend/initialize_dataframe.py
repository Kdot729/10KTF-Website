from core.backend.dataframe.superclass import Dataframe
import os, psycopg2, core.backend.monthly_volume_query as database
import core.backend.transactions_query as Testing
from dotenv import load_dotenv
from core.backend.sql.superclass import Query
#Note Load environment variables from .env.
load_dotenv()

def Querying(Graph_Specificity, NFT):
    Picked_Graph = Query.Determine_Dataframe_for_Graph(Graph_Specificity, NFT)
    Picked_Graph.Specific_Query()
    return Picked_Graph.Send_Query_Result_to_Frontend()

