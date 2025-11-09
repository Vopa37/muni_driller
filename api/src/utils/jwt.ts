import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret'

// export const authMiddleware = (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const authHeader = req.headers.authorization
//   if (!authHeader) return res.status(401).json({ error: 'Token chybí' })

//   const token = authHeader.split(' ')[1]

//   try {
//     const payload = jwt.verify(token, JWT_SECRET)
//     req.user = payload as any
//     next()
//   } catch {
//     res.status(401).json({ error: 'Neplatný token' })
//   }
// }

// Funkce pro generování tokenu
export const generateToken = (payload: object) => {
  return jwt.sign(payload, JWT_SECRET)
}

export const verifyToken = (token: string) => {
  // try {

  // } catch (error) {
  //   // if (error instanceof jwt.TokenExpiredError) {
  //   //   console.log('Token expired')
  //   // } else if (error instanceof jwt.JsonWebTokenError) {
  //   //   console.log('Invalid token')
  //   // } else {
  //   //   console.error('Unexpected error verifying token', error)
  //   // }
  // }
  return jwt.verify(token, JWT_SECRET)
}
