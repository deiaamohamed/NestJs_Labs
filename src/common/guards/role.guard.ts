import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from '../decorators/roles.decorator';

@Injectable()
export class RoleGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const roles = this.reflector.get(Roles, context.getHandler());

        if (!roles || roles.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const userRole = request.headers['x-role'];

        if (!userRole) {
            throw new ForbiddenException('x-role header is missing');
        }

        if (!roles.includes(userRole)) {
            throw new ForbiddenException(`Role "${userRole}" is not authorized. Required: ${roles.join(', ')}`);
        }

        return true;
    }
}
