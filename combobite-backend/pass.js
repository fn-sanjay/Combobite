import * as bcrypt from 'bcrypt';

const saltRounds = 10;
const password = 'admin123';  // Example password
const hashedPassword = await bcrypt.hash(password, saltRounds);

console.log(hashedPassword); // Check if this is being stored correctly in your database
