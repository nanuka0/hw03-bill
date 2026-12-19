// Split the bill between friend  
const billText = "87"
const friends = 4
const wallet = 25

const bill = Number(billText)
const leftover = bill % friends 
console.log(leftover) 
const share = (bill - leftover) / friends 
console.log(share)
console.log(friends % 2)  //ლუწია 
console.log(friends % 2 === 0)
const canPay = wallet >= bill && bill > 0 
console.log(canPay)
console.log(Number("ten") )// NaN , რადგან ციფრების სახით არაა წარმოდგენილი და number მხოლოდ რიცხვად ვერ გადააქცევს ( იმედია :დ )