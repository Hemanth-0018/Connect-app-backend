import User from "../model/user.model";
import RefreshToken from "../model/refresh-token.model";

import { hashPassword } from "../utils/hash-password";
import { generateAccessToken } from "../utils/generate-access-token";
import { generateRefreshToken } from "../utils/generate-refresh-token";
import { comparePassword } from "../utils/compare-password";
import jwt from "jsonwebtoken"


interface RegisterData {
  name: string;
  email: string;
  password: string;
}
interface LoginData{
  email:string;
  password:string;
}


export const register = async ({
  name,
  email,
  password,
}: RegisterData) => {
  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(
    password
  );

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const accessToken = generateAccessToken(
    user._id.toString()
  );

  const refreshTokenValue =
    generateRefreshToken(
      user._id.toString()
    );

  await RefreshToken.create({
    user: user._id,
    token: refreshTokenValue,
  });

  return {
    user,
    accessToken,
    refreshToken: refreshTokenValue,
  };
};




export const login=async({
    email,
    password,
}:LoginData)=>{
    const user =await User.findOne({
        email,
    });
    if(!user){
        throw new Error(
            "Invalid email or password"
        );
    }

    const isMatch= await comparePassword(
        password,
        user.password
    );

    if(!isMatch){
        throw new Error(
            "Invalid email or password"
        );
    }
    const accessToken=generateAccessToken(
        user._id.toString()
    )
    const refreshTokenValue=generateRefreshToken(
        user._id.toString()
    )
    await RefreshToken.create({
        user:user._id,
        token:refreshTokenValue
    })
    return{ 
        user,
        accessToken,
        refreshToken:refreshTokenValue
    }
}

export const logout = async (
  refreshToken: string
) => {
  await RefreshToken.findOneAndDelete({
    token: refreshToken,
  });

  return {
    message: "Logged out",
  };
};


export const refresh=async(
    refreshToken:string
)=>{
    if(!refreshToken){
        throw new Error(
            "Refresh token required"
        );
    }
    const storedToken=
        await RefreshToken.findOne({
            token:refreshToken,
        })
    if(!storedToken){
        throw new Error("Invalid refresh token")
    }
    const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET!
    )as{
        userId:string;
    }
    const accessToken=
        generateAccessToken(
            decoded.userId
        );
    return {
        accessToken,
    }
}
