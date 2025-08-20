import User from "../models/User.js";
import { hash, compare } from "bcryptjs";
import pkg from "jsonwebtoken";
const { sign } = pkg;

// Register a new user
export async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ msg: "Name, email, and password are required" });
  }
  try {
    const existingUser = await User.findOne({ email }); // <-- fixed
    if (existingUser)
      return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await user.save();
    res.status(201).json({ msg: "User registered successfully" });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ msg: "Server error", error });
  }
}

// Login a user
export async function login(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }); // <-- fixed
    if (!user)
      return res.status(400).json({ msg: "Invalid email or password" });

    const isMatch = await compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ msg: "Invalid email or password" });

    const token = sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ msg: "Server error", error });
  }
}

// Get user info
export async function getMe(req, res) {
  try {
    const user = await User.findById(req.user.id).select("-password"); // <-- fixed
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
}
