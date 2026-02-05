import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  create(data: any) {
    return this.repo.save(data);
  }

  async findAll(nome: string = '', pagina: number = 1) {
    const skip = (pagina - 1) * 10;
    const [usuarios, total] = await this.repo.findAndCount({
      where: { nome: Like(`%${nome}%`) },
      take: 10,
      skip: skip,
    });
    return { usuarios, total, pagina };
  }

  async findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  async update(id: number, data: any) {
    await this.repo.update(id, data);
    return this.repo.findOneBy({ id });
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}