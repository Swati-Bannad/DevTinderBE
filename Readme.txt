Dev Tinder  -   

#Requirement gathering

1. Create an Account
2. Login
3. Create your Profile
4. Explore other developer - feed page
5. sendconnection request
6. see request i have sent
7. See request who has sent request to me
7. see matches - people who have accepted me

# Tech Planning (HLD)
1. 2 microservices
    1)FE  - React
    2)BE  - Node JS(Express)


#LLD
 Database and API design
  REST API - GET, POST, PUT, PATCH, DELETE (http methods , CRUD operations)

Post: / Signup
Post: / Login
Get: /Profile
Post: /Profile
Patch / Profile
Delete: / Profile
Post :/ Send request - 1. Ignore 2. Interested
Post: / Review request - 1. Accept 2. reject
GET : /reviewrequests
GET: / review connections





S2 episode 04
advvanced routes 
/abc  -> localhost:3000/abc
/ab?c -> localhost:3000/abc , localhost:3000/ac
/ab+c -> localhost:3000/abc , localhost:3000/abbc, localhost:3000/abbbbbbc
/ab*cd -> localhost:3000/abSWATIBANNADcd
/a(bc)?d -> here bc is optional 

#Query params
localhost:3000/user?usedId=101
reading query : this can be fetched using req.query

# Dynamic params
localhost:3000/user/101

app.get("/user/:usedId")
reading poarams : this can be fetched using req.params



db username : swatibannad_db_user
password : BWNd2faT44nueKq7
connection string : mongodb+srv://swatibannad_db_user:BWNd2faT44nueKq7@cluster0.ylt7l75.mongodb.net/


APIs requires for our app

authRouter APIs
post - /signup
post - /login
post - /logout

profileRouter APIs
get - /profile/view
patch - /profile/edit
delete - /profile/delete


connectionRequestRouter APIs
post - /request/send/ignored/:userId
post - /request/send/interested/:userId
post - /request/review/accepted/:requestId
post - /request/review/rejected/:requestId

userRouter APIs
get - user/requests
get - user/connections
get - user/feed




