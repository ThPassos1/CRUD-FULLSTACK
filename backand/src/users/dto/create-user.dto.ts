import { IsEmail, IsNotEmpty, Length, Matches, IsAlphanumeric, IsNumberString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'João Silva' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @Matches(/^[a-zA-ZÀ-ÿ\s]+$/, { message: 'Nome deve conter apenas letras' })
  nome: string;

  @ApiProperty({ example: 'joao@email.com' })
  @IsNotEmpty({ message: 'Email é obrigatório' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email: string;

  @ApiProperty({ example: '123456' })
  @IsNotEmpty({ message: 'Matrícula é obrigatória' })
  @IsNumberString({}, { message: 'Matrícula deve conter apenas números' })
  matricula: string;

  @ApiProperty({ example: 'abc123' })
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @Length(6, 6, { message: 'A senha deve ter exatamente 6 dígitos' })
  @IsAlphanumeric('en-US', { message: 'A senha deve ser alfanumérica' })
  senha: string;
}