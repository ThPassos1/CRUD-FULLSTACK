import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty, Length, Matches, IsAlphanumeric, IsNumberString } from 'class-validator';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @Matches(/^[a-zA-ZÀ-ÿ\s]+$/, { message: 'Nome deve conter apenas letras' })
  nome: string; 

  @Column({ unique: true })
  @IsNotEmpty({ message: 'Email é obrigatório' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email: string;

  @Column()
  @IsNotEmpty({ message: 'Matrícula é obrigatória' })
  @IsNumberString({}, { message: 'Matrícula deve conter apenas números' })
  matricula: string;

  @Column()
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @Length(6, 6, { message: 'A senha deve ter exatamente 6 dígitos' })
  @IsAlphanumeric('en-US', { message: 'A senha deve ser alfanumérica' })
  senha: string;
}