import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    private users: User[] = [];
    private nextId = 1;

    create(createUserDto: CreateUserDto): User {
        // Check unique email
        const existingUser = this.users.find(u => u.email === createUserDto.email);
        if (existingUser) {
            throw new ConflictException(`User with email "${createUserDto.email}" already exists`);
        }

        const newUser: User = {
            id: this.nextId++,
            firstName: createUserDto.firstName,
            lastName: createUserDto.lastName,
            age: createUserDto.age,
            email: createUserDto.email,
            password: createUserDto.password,
            courses: createUserDto.courses || [],
        };

        this.users.push(newUser);
        return newUser;
    }

    findAll(): User[] {
        return this.users;
    }

    findOne(id: number): User {
        const user = this.users.find(u => u.id === id);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return user;
    }

    update(id: number, updateUserDto: UpdateUserDto): User {
        const user = this.findOne(id);

        // If email is being updated, check uniqueness
        if (updateUserDto.email && updateUserDto.email !== user.email) {
            const emailTaken = this.users.find(u => u.email === updateUserDto.email);
            if (emailTaken) {
                throw new ConflictException(`User with email "${updateUserDto.email}" already exists`);
            }
        }

        // Update only the provided fields
        Object.assign(user, updateUserDto);
        return user;
    }

    remove(id: number): User {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        const [deletedUser] = this.users.splice(index, 1);
        return deletedUser;
    }

    uploadImage(id: number, filename: string): User {
        const user = this.findOne(id);
        user.image = filename;
        return user;
    }
}
