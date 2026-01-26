import {Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private usuariosService:UsuariosService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey:process.env.JWT_SECRET || 'tu_clave_secreta_super_segura',
        });
    }

    async validate(payload: any){
        const user = await this.usuariosService.getUsuarioById(payload.sub);
        if(!user || !user.activo){
            throw new UnauthorizedException('Usuario no encontrado o inactivo');
        }
        return user;
    }
}

