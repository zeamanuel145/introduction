import { Body, Controller, Delete, Get, Param, Patch, Post, Query, ParseIntPipe,ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    /* 
    Your controller methods will go here
    /users 
    GET /users
    GET /users/:id
    POST /users
    PATCH /users/:id
    DELETE /users/:id
     */

    constructor(private readonly UsersService: UsersService){} 
    @Get() //GET /users
    findAll(@Query('role') role?: 'INTERN' | 'ADMIN') {
        return this.UsersService.findAll(role);
    }

    @Get(':id')//GET /users/:id
    findOne(@Param('id', ParseIntPipe) id:number) {
        return this.UsersService.findOne(id);
    }

    @Post() //POST /users
    create(@Body(ValidationPipe) createUserDto: CreateUserDto ){
        return this.UsersService.create(createUserDto)
    }

     @Patch(':id')//patch /users/:id
    update(@Param('id', ParseIntPipe) id:number, @Body(ValidationPipe) updateUserDto: UpdateUserDto) {
        return this.UsersService.update(id, updateUserDto);
    }

     @Delete(':id')//delete /users/:id
    delete(@Param('id',ParseIntPipe) id:number) {
        return this.UsersService.delete(id);
    }









}  
