import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUrl } from 'class-validator';

export class ResourceDto {
  @ApiProperty({
    example: 'article',
    description: 'Resource type, for example article, video, course, docs.',
  })
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty({
    example: 'HTML Introduction',
    description: 'Resource title.',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    description: 'Resource URL.',
  })
  @IsString()
  @IsUrl()
  link: string;
}
