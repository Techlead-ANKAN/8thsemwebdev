const isLoggedIn = true;

const authMiddleware = (req, res, next) => {
    if(isLoggedIn){
        next();
    }else{
        res.send("Access Denied!!")
    }
}

module.exports = authMiddleware;