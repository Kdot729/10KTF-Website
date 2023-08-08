from ..superclass import Query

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