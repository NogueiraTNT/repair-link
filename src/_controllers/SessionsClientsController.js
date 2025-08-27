import sqliteConnection from '../database/sqlite';
import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';

const authConfig = {
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
};

class SessionsClientsController {
  async create(req, res) {
    const { email, password } = req.body;
    const db = await sqliteConnection();

    const user = await db.get('SELECT * FROM clients WHERE email = ?', [email]);
    if (!user) {
      return res.status(400).json({ message: 'User not found.' });
    }
    const checkPassword = await compare(password, user.password);
    if (!checkPassword) {
      return res.status(400).json({ message: 'Invalid password.' });
    }

    const { secret, expiresIn } = authConfig.jwt;
    const token = sign({}, secret, {
      subject: String(user.id),
      expiresIn: expiresIn,
    });
    const { senha: _, ...userWithoutPassword } = user;
    return res.status(200).json({ user: userWithoutPassword, token });
  }
}

export default SessionsClientsController;
