import User from "../models/user.js";
import bcrypt from "bcrypt";

// Signup function
export const signup = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const userExist = await User.findOne({ username });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUserDetail = new User({ username, password: hashedPassword });
    await newUserDetail.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Signup Related Issue"});
  }
};

// Signin function
export const signin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid Password" });
    }

    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Login Related Issue", error: error.message });
  }
};

// Logout function
export const logout = (req, res) => {
  return res.json({ message: "Logout successful" });
};


export const getuser = async (req, res) => 
{
    try 
    {
      
      if (!user) 
      {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(user);
    } 
    catch (error) 
    {
      res.status(500).json({ message: "Get User Issue" });
    }
};

