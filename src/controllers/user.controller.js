import {AppDataSource} from "../database/db.js"; 
import {User} from "../entities/User.js";

const appdata = AppDataSource.getRepository(User);

const getAllUsers = async (req, res) => {
  try {
    const users = await appdata.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving users", error });
  }
};



export { getAllUsers };