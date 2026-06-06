import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateCourseDto {
	@IsOptional()
	@IsNumber()
	id?: number;

	@IsNotEmpty()
	@IsString()
	name: string;

	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	grade: number;

	@IsOptional()
	@IsArray()
	@IsNumber({}, { each: true })
	students?: number[];
}
