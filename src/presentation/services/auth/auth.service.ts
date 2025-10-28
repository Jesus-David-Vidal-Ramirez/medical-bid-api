import { JwtAdapter, bcryptAdapter } from "@/config";
import { IloginInterface, IloginRefreshInterface } from "@/interface";
import { validatorUserLogin } from "@/schema";
import { CustomError } from "@/errors/custom.error";
import { User } from "@/models";
import { information, message, resultValidacion } from "@/utils";

export class AuthService {

  public async loginUser(loginUserDto: IloginInterface) {
    const { username, password } = loginUserDto;

    const result = validatorUserLogin({ username, password });

    if (!result.success) {
      throw CustomError.badRequestZod(
        message.failed,
        information.InfoNotFound,
        resultValidacion(result)
      );
    }

    const existUser = await User.findOne({
      where: {
        usuario: username,
        borrado: 0,
      },
    });

    if (existUser === null)
      throw CustomError.badRequest(
        message.failed,
        information.ErrorAccessDenied
      );

    const isMatching = bcryptAdapter.compare(
      password,
      existUser.dataValues.pass
    );
    if (!isMatching)
      throw CustomError.badRequest(
        message.failed,
        information.ErrorAccessDenied
      );

    const token = await JwtAdapter.generateToken({
      id: existUser.dataValues.id,
      usuario: existUser.dataValues.usuario,
      nombre: existUser.dataValues.nombre,
    });

    if (!token)
      throw CustomError.internalServer(
        message.failed,
        information.ErrorCreateJWT
      );

    delete existUser.dataValues.pass;

    return {
      message: message.success,
      information: "Login Successful",
      data: {
        user: existUser,
        token,
      },
    };
  }

  public async refreshAuth(loginUserDto: IloginRefreshInterface) {
    const { id, usuario } = loginUserDto;
    const existUser = await User.findOne({
      where: {
        id,
        usuario,
        borrado: 0,
      },
    });

    if (existUser === null)
      throw CustomError.badRequest(
        message.failed,
        information.ErrorAccessDenied
      );

    const token = await JwtAdapter.generateToken({
      id: existUser.dataValues.id,
      usuario: existUser.dataValues.usuario,
      nombre: existUser.dataValues.nombre,
    });

    if (!token)
      throw CustomError.internalServer(
        message.failed,
        information.ErrorCreateJWT
      );

    delete existUser.dataValues.pass;

    return {
      message: message.success,
      information: "Refresh Login Successful",
      data: {
        user: existUser,
        token,
      },
    };
  }
}
