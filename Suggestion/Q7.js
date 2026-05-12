// Fixed version

async function getUser(in_email){
    if(in_email === "test@gmail.com"){
        return {email: in_email, password: "1234"};
    } else {
        return null;
    }
}

async function checkPassword(in_password, usrPassword){
    return in_password === usrPassword;
}

async function genJWT(in_password){
    return "JWT_TOKEN_ABC_123";
}

async function login(in_email, in_Password){
    try {
        // Step 1: get user
        const user = await getUser(in_email);

        if(!user){
            throw new Error("User not found");
        }

        // Step 2: check password
        const isValid = await checkPassword(in_Password, user.password);

        if(!isValid){
            throw new Error("Invalid password");
        }

        // Step 3: generate token
        const token = await genJWT(in_Password);

        return token;

    } catch(error){
        console.log("Login error:", error.message);
    }
}

// Test cases
login("test@gmail.com", "1234").then(res => console.log("Token:", res));
login("test@gmail.com", "wrong").then(res => console.log(res));
login("wrong@gmail.com", "1234").then(res => console.log(res));