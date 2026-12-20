import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity/user.entity.js";
import { QueryFailedError, Repository } from "typeorm";
import { CreateUserDto } from "./dto/create-user.dto.js";


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
    ) {}

    findAll() {
        return this.userRepo.find();
    }

    findOne(id: number) {
        return this.userRepo.findOneBy({ id });
    }

    async create(data: CreateUserDto) {
        const existingUser = await this.userRepo.findOneBy({ email: data.email });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const user = this.userRepo.create(data);

        try {
            return await this.userRepo.save(user);
        } catch (error) {
            if (error instanceof QueryFailedError && error.driverError?.code === '23505') {
                throw new ConflictException(error.driverError?.detail ?? 'Duplicate value');
            }
            throw error;
        }
    }
}
