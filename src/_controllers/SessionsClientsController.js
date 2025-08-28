import sqliteConnection from '../database/sqlite.js';
import { compare } from 'bcryptjs';
import pkg from 'jsonwebtoken';
const { sign } = pkg;

const authConfig = {
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
};

class SessionsUsersController {
  async create(req, res) {
    const { email, senha } = req.body;
    const db = await sqliteConnection();
    const user = await db.get('SELECT * FROM clients WHERE email = ?', [email]);

    if (!user) {
      return res.status(401).json({ message: 'E-mail e/ou senha incorretos.' });
    }

    const passwordMatched = await compare(senha, user.senha);

    if (!passwordMatched) {
      return res.status(401).json({ message: 'E-mail e/ou senha incorretos.' });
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

export default SessionsUsersController;
