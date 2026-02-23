const User = require("../models/User");
const Employee = require("../models/Employee");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {

Query: {

login: async (_, { username, password }) => {

  const user = await User.findOne({ username });

  if (!user) throw new Error("User not found");

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) throw new Error("Invalid password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  return { token, user };
},

getAllEmployees: async () => {

  return await Employee.find();
},

searchEmployeeById: async (_, { id }) => {

  return await Employee.findById(id);
},

searchEmployee: async (_, { designation, department }) => {

  return await Employee.find({
    $or: [{ designation }, { department }]
  });
}

},

Mutation: {

signup: async (_, { username, email, password }) => {

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    email,
    password: hashed
  });

  return await user.save();
},

addEmployee: async (_, args) => {

  const employee = new Employee(args);

  return await employee.save();
},

updateEmployee: async (_, { id, ...rest }) => {

  return await Employee.findByIdAndUpdate(id, rest, { new: true });
},

deleteEmployee: async (_, { id }) => {

  await Employee.findByIdAndDelete(id);

  return "Employee Deleted";
}

}

};