import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './entities/course.entity';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private nextId = 1;

  create(createCourseDto: CreateCourseDto): Course {
    const newCourse: Course = {
      id: this.nextId++,
      name: createCourseDto.name,
      grade: createCourseDto.grade,
      students: createCourseDto.students || [],
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  findAll(): Course[] {
    return this.courses;
  }

  findOne(id: number): Course {
    const course = this.courses.find(c => c.id === id);
    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    return course;
  }

  update(id: number, updateCourseDto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    Object.assign(course, updateCourseDto);
    return course;
  }

  remove(id: number): Course {
    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    const [deletedCourse] = this.courses.splice(index, 1);
    return deletedCourse;
  }
}
