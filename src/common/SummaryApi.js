

export const baseURL = "http://localhost:8080"

const SummaryApi = {
    register :{
        url:'/api/users/register',
        method : 'post'
    },
    login :{
        url:'/api/users/login',
        method : 'post'
    },
    forgot_password :{
        url:'/api/users/forgot-password',
        method : 'put'
    },
    forgot_password_otp_verification :{
        url:'/api/users/verify-forgot-password-otp',
        method : 'put'
    },
    reset_password:{
         url:'/api/users/reset-password',
        method : 'put'
    },
    refreshToken : {
        url : 'api/users/refresh-token',
        method : 'post'
    },
    userDetails : {
        url: 'api/users/user-details',
        method: 'post'
    },
    logout : {
        url: 'api/users/logout',
        method: 'get'
    },
    uploadAvatar : {
        url: "api/users/upload-avatar",
        method : 'put'
    },
    updateUserDetails : {
        url : '/api/users/update-user',
        method : 'put'
    },
    

}

export default SummaryApi;