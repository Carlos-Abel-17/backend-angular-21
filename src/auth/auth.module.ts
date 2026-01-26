import { Module } from "@nestjs/common";
import { UsuariosModule } from "src/usuarios/usuarios.module";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./strategies/jwt.strategy";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";


@Module({
    imports:[
        UsuariosModule,
        PassportModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'tu_clave_secreta_super_segura',
            signOptions:{ expiresIn: parseInt(process.env.JWT_EXPIRE_IN || '2h')},
        })
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy],
    exports: [AuthService],
})
export class AuthModule{}