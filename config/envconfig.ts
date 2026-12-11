import dotenv from 'dotenv'

dotenv.config();

export const ENV={
    url:process.env.BASE_URL as string,
    email:process.env.USER_EMAIL as string,
    password:process.env.USER_PASSWORD as string
}