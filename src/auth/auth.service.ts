import {Injectable, UnauthorizedException} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsuariosService } from "src/usuarios/usuarios.service";
import * as bcrypt from 'bcrypt';
import { loginDto } from "./dto/login.dto";

@Injectable()
export class AuthService{
    constructor(
        private usuariosService: UsuariosService,
        private jwtService: JwtService
    ){}

    async validateUser(email:string, password:string):Promise<any>{
        const usuarios = await this.usuariosService.getAllUsuarios();
        const user = usuarios.users.find((u:any)=>u.email === email);
        if(!user){
            throw new UnauthorizedException('Credenciales incorrectas');
        }

        //Para Desarrollo: si la contraseña no esta hasheada, comparar directamente
        let isPasswordValid = false;

        if(user.password && user.password.startsWith('$2b$')){
            isPasswordValid = await bcrypt.compare(password, user.password);
        }else{
            //contraseña en texto plano (solo para desarrollo)
            isPasswordValid = user.password === password;
        }

        if(!isPasswordValid){
            throw new UnauthorizedException('credenciales incorrectas');
        }

        if(!user.activo){
            throw new UnauthorizedException('Usuario no activo');
        }

        const {password:_, ...result} = user;
        return result;
    }

    async login(LoginDto: loginDto){
        const user = await this.validateUser(LoginDto.email, LoginDto.password);

        const payload = {
            email: user.email, 
            sub: user.id,
            rol:user.rol,
            permisos:user.permisos
        };

        return {
            access_token: this.jwtService.sign(payload),
            user:{
                id:user.id,
                nombre:user.nombre,
                email: user.email,
                rol:user.rol,
                permisos:user.permisos
            },
        };
    }

    async hashPassword(password:string):Promise<string>{
        const saltRounds = 10;
        return bcrypt.hash(password,saltRounds);
    }
}