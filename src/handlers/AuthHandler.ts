import { auth } from "#/lib/auth";

const signIn=async(email:string,password:string)=>{
    return await auth.api.signInEmail({
        body:{
            email:email,
            password:password,
            callbackURL:"/"
        }
    })
}

const signUp=async(username:string,email:string,password:string)=>{
    return await auth.api.signUpEmail({
        body:{
            name:username,
            email:email,
            password:password,
            callbackURL:"/"
        }
    })
}

const signOut=async()=>{
    return await auth.api.signOut()
}


const getSession=async()=>{
    return await auth.api.getSession()
}

export {
    signIn,
    signUp,
    signOut,
    getSession
}
