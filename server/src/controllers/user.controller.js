import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import User from "../models/user.model.js";

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(req.user?._id); // hellow
  } catch (error) {
    throw new ApiError(
      500,
      "someting went wrong while generating access and refresh token"
    );
  }
};

export const userRegister = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if ([name, email, password].some((f) => f?.trim() === "")) {
    throw new ApiError(400, "all fields are required");
  }
  const exitsUser = await User.findOne({
    $or: [{ name }, { email }],
  });
  if (exitsUser) {
    throw new ApiError(401, "user already exists here.");
  }
  const users = await User.create({
    name,
    email,
    password,
  });
  const newUsers = await User.findById(users?.id).select(
    "-refreshToken -password"
  );

  if (!newUsers) {
    throw new ApiError(500, "something went wrong while create a new user");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, newUsers, "register user successfully"));
});
export const userLogin = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!(email && password)) {
    throw new ApiError(400, "email and password is required");
  }

  const exitsUser = User.findOne({ $or: [{ name, email }] });
  if (!exitsUser) {
    throw new ApiError(401, "unauthrized request");
  }
  const options = {
    httpOnly: true,
    secure: true,
  };
  const {} = generateAccessAndRefreshToken(req.user?._id);

  return res
    .status(200)
    .cookie()
    .cookie()
    .json(new ApiResponse(200, {}, "user login successfully"));
});
export const userLogOut = AsyncHandler(async (req, res) => {});
export const changePassword = AsyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;
});
export const changeAvatar = AsyncHandler(async (req, res) => {
  // change user avatar
});
export const refreshAccessToken = AsyncHandler(async (req, res) => {});
export const forgotPassword = AsyncHandler(async (req, res) => {});
