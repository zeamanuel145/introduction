import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';


@Injectable()
export class UsersService {
    private users = [{ id: 1, name: 'John Doe', email:'zeamanuel@example.com', role:'ADMIN' },
        { id: 2, name: 'Jane Smith', email:'janesmith@example.com', role:'INTERN' },
        { id: 3, name: 'Alice Johnson', email:'alicejohnson@example.com', role:'INTERN' },
        { id: 4, name: 'Bob Brown', email:'bobbrown@example.com', role:'INTERN' },
        { id: 5, name: 'Charlie Davis', email:'charliedavis@example.com', role:'ADMIN' }
    ];
    findAll(role?: 'INTERN' | 'ADMIN') {
        if (role) {
            const roleUsers = this.users.filter(user => user.role === role);
            if (!roleUsers.length) throw new NotFoundException(`User with role ${role} not found`);
            return roleUsers;
        }
        return this.users;
    }
    findOne(id: number) {
        const user = this.users.find(user => user.id === id);
        if (!user) throw new NotFoundException(`User with id ${id} not found`); 
        return user;
    }
     create(createUserDto: CreateUserDto) {
        const userByHigherId =[...this.users].sort((a,b)=>b.id - a.id)
        const newUser ={
            id: userByHigherId[0].id +1,
            ...createUserDto
        }
        this.users.push(newUser);
        return newUser;
        } 

        update(id: number, updateUserDto: UpdateUserDto) {
            this.users =  this.users.map(user=>{
                if(user.id === id){
                    return{...user, ...updateUserDto}
                }
                return user;
            })
            return this.findOne(id);
        }

        delete(id: number) {
            const removedUser = this.findOne(id);
            this.users = this.users.filter(user => user.id !== id);
            return removedUser;
        }


    }
