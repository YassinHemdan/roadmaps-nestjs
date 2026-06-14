import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRoadmapDto {
  @ApiProperty({
    example: '"ed4a8d1d-ded8-433e-9568-8ac8428270ca',
    description: 'Unique roadmap ID used by the application.',
  })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({
    example: 'Frontend Developer Roadmap',
    description: 'Roadmap name.',
  })
  @IsString()
  @IsNotEmpty()
  name: string;
}
