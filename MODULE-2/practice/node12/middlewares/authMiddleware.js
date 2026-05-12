const isLoggedIn = false;

const authMiddleware = (req, res, next) => {
    if(isLoggedIn){
        next();
    }else{
        res.send("Access Denied!!")
    }
}

module.exports = authMiddleware