import express, {Request, Response} from 'express'
const router = express.Router();

const nameRegex = /^(?!\s+$)[A-Za-zÀ-ỹà-ỹ\s]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/validate", (req: Request, res: Response) => {
  const fullName: string = req.body.fullName;
  const email:string = req.body.email;
  const comment:string = req.body.comment;
  var err = 0;
  err += nameRegex.test(fullName)?  0: 1;
  err += emailRegex.test(email)? 0: 2;
  err += comment == '' ? 4 : 0;
  return res.json({ code: err });
})

export default router;
